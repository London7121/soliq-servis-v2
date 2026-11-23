import https from 'node:https';
import type { Agent } from 'node:http';
import type { Plugin } from 'vite';
import { NOINDEX_PREFIXES, SEO_PAGES, SITE_ORIGIN } from '../src/config/seo.ts';

/**
 * Build paytida dist/sitemap.xml yasaydi:
 *  - config/seo.ts dagi barcha ochiq sahifalar (qo'lda yuritiladigan ro'yxat kerak emas)
 *  - /en Tax-Free sahifalari
 *  - backenddagi yangiliklar (/news/:id) — yuklab bo'lmasa build to'xtamaydi, faqat ogohlantiriladi
 */
const EN_PAGES = ['/en', '/en/taxfree-steps', '/en/refund-calculator', '/en/taxfree-locations', '/en/taxfree-videos', '/en/taxfree-faq', '/en/taxfree-docs', '/en/taxfree-news'];

/** Backend bir so'rovda ko'pi bilan shuncha qaytaradi */
const NEWS_PAGE_SIZE = 10;
const NEWS_MAX_PAGES = 50;

interface NewsEntry {
  id: number;
  created_at?: string;
  createdAt?: string;
}

export function sitemapPlugin({ agent }: { agent?: Agent } = {}): Plugin {
  return {
    name: 'soliq-sitemap',
    apply: 'build',
    async generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls: { loc: string; lastmod: string; priority: string }[] = [];

      for (const path of Object.keys(SEO_PAGES)) {
        if (NOINDEX_PREFIXES.some((p) => path.startsWith(p))) continue;
        urls.push({ loc: SITE_ORIGIN + path, lastmod: today, priority: path === '/' ? '1.0' : path.split('/').length > 2 ? '0.6' : '0.8' });
      }
      for (const path of EN_PAGES) urls.push({ loc: SITE_ORIGIN + path, lastmod: today, priority: path === '/en' ? '0.8' : '0.6' });

      try {
        const news = await fetchAllNews(agent);
        for (const n of news) {
          const date = (n.created_at || n.createdAt || '').slice(0, 10);
          urls.push({ loc: `${SITE_ORIGIN}/news/${n.id}`, lastmod: /^\d{4}-\d{2}-\d{2}$/.test(date) && !date.startsWith('0001') ? date : today, priority: '0.5' });
        }
        this.info(`sitemap: ${urls.length} ta manzil (${news.length} ta yangilik)`);
      } catch (error) {
        this.warn(`sitemap: yangiliklarni yuklab bo'lmadi, faqat statik sahifalar yozildi (${(error as Error).message})`);
      }

      const body = urls
        .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`)
        .join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Avtomatik yasalgan (scripts/sitemap-plugin.ts) — qo'lda tahrirlamang -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
      });
    },
  };
}

async function fetchAllNews(agent?: Agent): Promise<NewsEntry[]> {
  const all: NewsEntry[] = [];
  for (let page = 1; page <= NEWS_MAX_PAGES; page++) {
    const res = await postJson(`${SITE_ORIGIN}/api/v1/public/news/list`, { page, limit: NEWS_PAGE_SIZE }, agent);
    const data = (res as { data?: { news?: NewsEntry[]; News?: NewsEntry[]; count?: number; Count?: number } }).data ?? {};
    const items = data.news ?? data.News ?? [];
    all.push(...items);
    const total = data.count ?? data.Count ?? 0;
    if (!items.length || all.length >= total) break;
  }
  return all;
}

/** Korporativ proxy ba'zan ulanishni uzadi — 6 martagacha urinib ko'ramiz */
async function postJson(url: string, body: object, agent?: Agent, attempt = 1): Promise<unknown> {
  try {
    return await new Promise((resolve, reject) => {
      const req = https.request(url, { method: 'POST', agent, timeout: 10_000, headers: { 'Content-Type': 'application/json' } }, (res) => {
        let raw = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => (raw += chunk));
        res.on('end', () => {
          if ((res.statusCode ?? 500) >= 400) return reject(new Error(`HTTP ${res.statusCode}`));
          try {
            resolve(JSON.parse(raw));
          } catch {
            reject(new Error('JSON emas'));
          }
        });
      });
      req.on('timeout', () => req.destroy(new Error('timeout')));
      req.on('error', reject);
      req.end(JSON.stringify(body));
    });
  } catch (error) {
    if (attempt >= 6) throw error;
    await new Promise((r) => setTimeout(r, 500 * attempt));
    return postJson(url, body, agent, attempt + 1);
  }
}
