import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { useRecentStore } from '@/stores/recent.store';
import { DEFAULT_SEO, DYNAMIC_SEO_PREFIXES, NOINDEX_PREFIXES, SEO_PAGES, SITE_NAME, SITE_ORIGIN } from '@/config/seo';

const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/og-cover.png`;

/**
 * Har sahifaga o'z <title>, description, canonical, og:* va robots teglarini qo'yadi.
 * Ma'lumot: config/seo.ts. Ma'lumoti backenddan keladigan sahifalar (yangilik) o'zi `usePageSeo` chaqiradi.
 */
export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalizePath(pathname);
    const noindex = NOINDEX_PREFIXES.some((p) => path === p || path.startsWith(p.endsWith('/') ? p : `${p}/`));
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setCanonical(SITE_ORIGIN + path);

    // Dinamik sahifa sarlavhani o'zi qo'yadi — bu yerda ustidan yozib yubormaymiz
    if (DYNAMIC_SEO_PREFIXES.some((p) => path.startsWith(p))) return;

    const entry = SEO_PAGES[path];
    applySeo({ title: entry?.title, description: entry?.description, path });
  }, [pathname]);

  return null;
}

/** Ma'lumot yuklangandan keyin sahifa o'z SEO teglarini qo'yishi uchun (masalan, yangilik sahifasi) */
export function usePageSeo(seo: { title?: string; description?: string; image?: string } | null) {
  const { pathname } = useLocation();
  const title = seo?.title;
  const description = seo?.description;
  const image = seo?.image;
  useEffect(() => {
    if (!title) return;
    applySeo({ title, description, image, path: normalizePath(pathname) });
  }, [title, description, image, pathname]);
}

function normalizePath(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
}

function applySeo({ title: pageTitle, description: desc, image, path }: { title?: string; description?: string; image?: string; path: string }) {
  const base = pageTitle ?? DEFAULT_SEO.title;
  const title = base === DEFAULT_SEO.title ? base : `${base} — ${SITE_NAME}`;
  const description = (desc ?? DEFAULT_SEO.description).replace(/\s+/g, ' ').trim().slice(0, 300);
  const ogImage = image ? new URL(image, SITE_ORIGIN).href : DEFAULT_OG_IMAGE;

  document.title = title;
  // "Yaqinda ko'rilganlar" uchun (faqat o'z sarlavhasi bor sahifalar)
  if (base !== DEFAULT_SEO.title) useRecentStore.getState().track(path, base);
  setMeta('name', 'description', description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', SITE_ORIGIN + path);
  setMeta('property', 'og:image', ogImage);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'twitter:image', ogImage);
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}
