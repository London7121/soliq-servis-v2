import { create } from 'zustand';

/**
 * Admin sessiyasi.
 *
 * Backend login javobida `sessionId` va `expiresAt` (sekund) qaytaradi.
 * `sessionId` barcha so'rovlarga `Authorization: Bearer <sessionId>` bo'lib qo'shiladi.
 *
 * "Eslab qolish" belgilansa — localStorage, aks holda sessionStorage (brauzer yopilsa o'chadi).
 * Kalit nomlari eski Angular versiyasi bilan bir xil: foydalanuvchi qayta login qilmaydi.
 */
const KEYS = {
  access: 'auth_access_token',
  session: 'auth_refresh_token',
  expiresAt: 'auth_expires_at',
  remember: 'auth_remember_me',
} as const;

function read(key: string): string | null {
  try {
    return sessionStorage.getItem(key) ?? localStorage.getItem(key);
  } catch {
    return null;
  }
}

function clearStorage() {
  try {
    for (const key of Object.values(KEYS)) {
      sessionStorage.removeItem(key);
      localStorage.removeItem(key);
    }
  } catch {
    /* storage bloklangan */
  }
}

function readToken(): string | null {
  const token = read(KEYS.access) || read(KEYS.session);
  return token && token !== 'undefined' && token !== 'null' ? token : null;
}

interface AuthState {
  /** Bearer sifatida yuboriladigan token (sessionId) */
  token: string | null;
  /** Sessiya tugash vaqti, sekundlarda */
  expiresAt: number;

  login: (params: { sessionId: string; expiresAt: number; remember: boolean }) => void;
  logout: () => void;
  /** Sessiya mavjud va muddati o'tmaganmi */
  isSessionValid: () => boolean;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  token: readToken(),
  expiresAt: Number(read(KEYS.expiresAt) ?? 0),

  login: ({ sessionId, expiresAt, remember }) => {
    clearStorage();
    const storage = remember ? localStorage : sessionStorage;
    if (remember) localStorage.setItem(KEYS.remember, '1');
    storage.setItem(KEYS.access, '');
    storage.setItem(KEYS.session, sessionId);
    storage.setItem(KEYS.expiresAt, String(expiresAt));
    set({ token: sessionId, expiresAt });
  },

  logout: () => {
    clearStorage();
    set({ token: null, expiresAt: 0 });
  },

  isSessionValid: () => {
    const { token, expiresAt } = get();
    return !!token && !!expiresAt && expiresAt * 1000 > Date.now();
  },
}));

/** React tashqarisida (axios interceptor) token olish uchun */
export const getAuthToken = () => useAuthStore.getState().token;
