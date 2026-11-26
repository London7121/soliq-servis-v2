import { create } from 'zustand';

/**
 * "Yaqinda ko'rilganlar": tashrif buyuruvchi ochgan sahifalar (eng yangisi birinchi).
 * Faqat shu brauzerda saqlanadi (localStorage) — serverga hech narsa yuborilmaydi.
 * Yozish: components/system/SeoManager (sahifa sarlavhasi qo'yilganda).
 * Ko'rsatish: qidiruv oynasi (bo'sh holatda) va bosh sahifadagi lenta.
 */
export interface RecentPage {
  path: string;
  title: string;
  at: number;
}

const KEY = 'recent_pages';
const MAX = 8;
/** Ro'yxatga kiritilmaydi: bosh sahifa va Tax-Free (EN) sayti */
const skip = (path: string) => path === '/' || path === '/en' || path.startsWith('/en/');

function load(): RecentPage[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((p) => typeof p?.path === 'string' && typeof p?.title === 'string').slice(0, MAX) : [];
  } catch {
    return [];
  }
}

function save(pages: RecentPage[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(pages));
  } catch {
    /* maxfiy rejim — saqlanmasa ham ishlayveradi */
  }
}

export const useRecentStore = create<{
  pages: RecentPage[];
  track: (path: string, title: string) => void;
  clear: () => void;
}>()((set, get) => ({
  pages: typeof window === 'undefined' ? [] : load(),
  track: (path, title) => {
    if (skip(path) || !title.trim()) return;
    const pages = [{ path, title: title.trim(), at: Date.now() }, ...get().pages.filter((p) => p.path !== path)].slice(0, MAX);
    save(pages);
    set({ pages });
  },
  clear: () => {
    save([]);
    set({ pages: [] });
  },
}));
