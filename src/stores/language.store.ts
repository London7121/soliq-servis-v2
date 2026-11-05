import { create } from 'zustand';
import i18n from '@/i18n';

/**
 * Sayt tili.
 *  - uz / ru — asosiy sayt tillari;
 *  - en — inglizcha Tax-Free sayti (`/en/*`). EN tanlansa foydalanuvchi /en ga o'tadi,
 *    asosiy saytga qaytganda EN'dan oldingi til tiklanadi.
 *
 * Til sessionStorage'da saqlanadi (eski versiya bilan bir xil kalit: `lang`).
 */
export type Lang = 'uz' | 'ru' | 'en';

const LANG_KEY = 'lang';
const LANG_BEFORE_EN_KEY = 'lang_before_en';

export const isLang = (value: unknown): value is Lang => value === 'uz' || value === 'ru' || value === 'en';

function readSession(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSession(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* storage bloklangan */
  }
}

/** Accept-Language sarlavhasi uchun */
export const ACCEPT_LANGUAGE: Record<Lang, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-US' };

interface LanguageState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** EN'ga o'tishdan oldin tanlangan til (asosiy saytga qaytish uchun) */
  langBeforeEn: () => Exclude<Lang, 'en'>;
}

const initial = readSession(LANG_KEY);

export const useLanguageStore = create<LanguageState>()((set, get) => ({
  lang: isLang(initial) ? initial : 'uz',

  setLang: (lang) => {
    const prev = get().lang;
    if (prev === lang) return;
    if (lang === 'en' && prev !== 'en') writeSession(LANG_BEFORE_EN_KEY, prev);
    writeSession(LANG_KEY, lang);
    void i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    set({ lang });
  },

  langBeforeEn: () => {
    const saved = readSession(LANG_BEFORE_EN_KEY);
    return saved === 'ru' ? 'ru' : 'uz';
  },
}));

export const getLang = () => useLanguageStore.getState().lang;
