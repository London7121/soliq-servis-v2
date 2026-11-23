import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { HOME_SERVICES } from '@/data/home';
import { SEGMENTS } from '@/data/segments';
import { LEGAL_DOCUMENTS } from '@/data/documents';
import { SEO_PAGES } from '@/config/seo';
import { OPEN_DATA_NAV } from '@/data/open-data-nav';
import { usePublicServices } from '@/queries/services.queries';
import { usePublicNews } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';

/**
 * Sayt bo'ylab qidiruv indeksi (components/search/SearchDialog).
 * Manbalar: sahifalar, xizmatlar, segment havolalari (my.soliq.uz), me'yoriy hujjatlar,
 * backenddagi mahsulot/xizmatlar va so'nggi yangiliklar.
 * Yangi sahifa qo'shilsa — config/seo.ts dagi SEO_PAGES ga qo'shilishi kifoya, bu yerga avtomatik tushadi.
 */
export type SearchGroup = 'pages' | 'services' | 'links' | 'documents' | 'news';

export interface SearchItem {
  id: string;
  group: SearchGroup;
  title: string;
  subtitle?: string;
  href: string;
  external?: boolean;
  /** Qidiruvda hisobga olinadigan qo'shimcha matn (ko'rsatilmaydi) */
  keywords?: string;
}

/** Sahifalar uchun tarjima kalitlari — bo'lmasa SEO sarlavhasi (o'zbekcha) olinadi */
const PAGE_LABELS: Record<string, string> = {
  '/': 'FOOTER.LINKS.HOME',
  '/all-services': 'FOOTER.LINKS.SERVICES_ALL',
  '/region-data': 'NAV.REGION_DATA',
  '/video': 'VIDEO.TITLE',
  '/documents': 'NAV.DOCUMENTS',
  '/corruption': 'NAV.CORRUPTION',
  '/news': 'HOME.NEWS',
  '/announcements': 'NAV.ANNOUNCEMENTS',
  '/contacts': 'FOOTER.CONTACTS',
  '/open-data': 'NAV.OPEN_DATA',
  '/services/product-and-services': 'NAV.PRODANDSERVICES',
  '/individuals': 'NAV.INDIVIDUALS',
  '/entrepreneurs': 'NAV.ENTREPRENEURS',
  '/legal-entities': 'NAV.LEGAL',
};

/** O'zbek lotinidagi apostrof variantlari, katta-kichik harf va diakritikani bir xil qiladi */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[‘’ʻʼ'`´]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Har bir so'z topilishi shart; sarlavhada topilsa yuqoriroq */
export function scoreItem(item: SearchItem, words: string[]): number {
  const title = normalize(item.title);
  const rest = normalize(`${item.subtitle ?? ''} ${item.keywords ?? ''}`);
  let score = 0;
  for (const w of words) {
    if (title.startsWith(w)) score += 4;
    else if (title.includes(w)) score += 3;
    else if (rest.includes(w)) score += 1;
    else return 0;
  }
  return score;
}

export function useSearchIndex(enabled: boolean): SearchItem[] {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  // Faqat qidiruv oynasi ochilganda yuklanadi (TanStack keshi bosh sahifa bilan umumiy)
  const { data: services = [] } = usePublicServices();
  const { data: news } = usePublicNews({ page: 1, limit: 10 });

  return useMemo(() => {
    if (!enabled) return [];
    const items: SearchItem[] = [];

    for (const [path, seo] of Object.entries(SEO_PAGES)) {
      const key = PAGE_LABELS[path];
      items.push({ id: `p:${path}`, group: 'pages', title: key ? t(key) : seo.title, href: path, keywords: `${seo.title} ${seo.description ?? ''}` });
    }
    for (const nav of OPEN_DATA_NAV) {
      items.push({ id: `od:${nav.path}`, group: 'pages', title: t(nav.label), subtitle: t('NAV.OPEN_DATA'), href: `/open-data/${nav.path}` });
    }
    items.push({ id: 'p:/en', group: 'pages', title: 'Tax Free Uzbekistan', subtitle: 'English', href: '/en', keywords: 'tax free refund tourist' });
    items.push({ id: 'p:guide', group: 'pages', title: t('GUIDE.TITLE'), subtitle: t('GUIDE.EYEBROW'), href: '/#yoriqchi', keywords: t('GUIDE.SUBTITLE') });

    for (const s of HOME_SERVICES) {
      items.push({ id: `s:${s.route}`, group: 'services', title: t(s.title), href: s.route, keywords: s.description });
    }
    for (const s of services) {
      items.push({
        id: `api:${s.id}`,
        group: 'services',
        title: pickLocalized(s, 'name', lang),
        subtitle: t('NAV.PRODANDSERVICES'),
        href: `/services/product-and-services#${s.id}`,
        keywords: pickLocalized(s, 'description', lang).replace(/<[^>]+>/g, ' ').slice(0, 300),
      });
    }

    for (const segment of SEGMENTS) {
      for (const group of segment.dropdown) {
        for (const link of group.children) {
          items.push({
            id: `l:${segment.title}:${link.url}:${link.text}`,
            group: 'links',
            title: t(link.text),
            subtitle: `${t(segment.title)} · ${t(group.text)}`,
            href: link.url,
            external: /^https?:/.test(link.url),
          });
        }
      }
    }

    for (const doc of LEGAL_DOCUMENTS) {
      for (const file of doc.files) {
        items.push({ id: `d:${file.url}`, group: 'documents', title: file.name, subtitle: doc.category, href: file.url, external: true });
      }
    }

    for (const n of news?.items ?? []) {
      items.push({ id: `n:${n.id}`, group: 'news', title: pickLocalized(n, 'title', lang), href: `/news/${n.id}` });
    }

    return items.filter((i) => i.title);
  }, [enabled, t, lang, services, news]);
}
