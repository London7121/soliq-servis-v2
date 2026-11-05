import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { DEFAULT_SEO, NOINDEX_PREFIXES, SEO_PAGES, SITE_NAME, SITE_ORIGIN } from '@/config/seo';

/**
 * Har sahifaga o'z <title>, description, canonical, og:* va robots teglarini qo'yadi.
 * Ma'lumot: config/seo.ts
 */
export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const entry = SEO_PAGES[path];
    const pageTitle = entry?.title ?? DEFAULT_SEO.title;
    const title = pageTitle === DEFAULT_SEO.title ? pageTitle : `${pageTitle} — ${SITE_NAME}`;
    const description = entry?.description ?? DEFAULT_SEO.description;
    const canonical = SITE_ORIGIN + path;
    const noindex = NOINDEX_PREFIXES.some(
      (p) => path === p || path.startsWith(p.endsWith('/') ? p : `${p}/`),
    );

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setCanonical(canonical);
  }, [pathname]);

  return null;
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
