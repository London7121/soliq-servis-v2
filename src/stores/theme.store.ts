import { create } from 'zustand';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'app_theme';

function readTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/** `<html data-theme="...">` — Tailwind `dark:` varianti va CSS o'zgaruvchilar shunga qaraydi */
function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>()((set, get) => ({
  theme: readTheme(),
  setTheme: (theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage bloklangan */
    }
    applyTheme(theme);
    set({ theme });
  },
  toggle: () => get().setTheme(get().theme === 'light' ? 'dark' : 'light'),
}));

/**
 * Admin panel doim yorug' rejimda ishlaydi — bu funksiya foydalanuvchi tanlovini
 * o'zgartirmasdan faqat `<html>` atributini vaqtincha almashtiradi.
 */
export function forceDocumentTheme(theme: Theme | null) {
  applyTheme(theme ?? useThemeStore.getState().theme);
}
