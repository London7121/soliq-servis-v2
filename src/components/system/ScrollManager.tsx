import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Sahifa almashganda tepaga qaytaradi; URL'da #anchor bo'lsa — o'sha elementga suriladi
 * (masalan: /services/help-taxpayers#tariflar, /services/product-and-services#12).
 * Element ma'lumot yuklangandan keyin paydo bo'lishi mumkin — shuning uchun bir necha marta urinadi.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let attempts = 0;
    let timer: number | undefined;

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts++ < 20) timer = window.setTimeout(tryScroll, 150);
    };
    tryScroll();

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
