import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { env } from '@/config/env';
import { getAuthToken } from '@/stores/auth.store';
import { ACCEPT_LANGUAGE, getLang } from '@/stores/language.store';

/**
 * Yagona HTTP klient. Barcha backend so'rovlari shu orqali yuboriladi.
 *
 * Har so'rovga avtomatik qo'shiladi:
 *  - Authorization: Bearer <sessionId>  (admin login qilgan bo'lsa)
 *  - Accept-Language                    (joriy sayt tili)
 *  - X-Requested-With: XMLHttpRequest
 *  - withCredentials: true              (cookie'lar yuboriladi)
 */
export const http = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true,
  headers: { 'X-Requested-With': 'XMLHttpRequest' },
});

http.interceptors.request.use((config) => {
  config.headers.set('Accept-Language', ACCEPT_LANGUAGE[getLang()]);

  const token = getAuthToken();
  if (token && !config.headers.has('Authorization')) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

/**
 * Tarmoq uzilishida qayta urinish. Korporativ proxy ba'zan ulanishni javobsiz uzadi
 * (brauzerda `ERR_EMPTY_RESPONSE`) — bunday so'rov serverga yetmagan, uni qayta yuborish xavfsiz.
 * Faqat javob umuman kelmagan holatda va faqat o'qish so'rovlari uchun (GET yoki `.../list`, `.../get`):
 * ariza/yaratish kabi POST'lar ikki marta ketib qolmasligi uchun qayta yuborilmaydi.
 */
const MAX_RETRIES = 2;

function isSafeToRetry(config: InternalAxiosRequestConfig): boolean {
  const method = (config.method ?? 'get').toLowerCase();
  if (method === 'get' || method === 'head') return true;
  return method === 'post' && /\/(list|get)(\/|\?|$)/.test(config.url ?? '');
}

http.interceptors.response.use(undefined, async (error: unknown) => {
  if (!(error instanceof AxiosError) || error.response || !error.config) throw error;
  if (error.code === AxiosError.ERR_CANCELED) throw error;
  const config = error.config as InternalAxiosRequestConfig & { __retryCount?: number };
  const attempt = config.__retryCount ?? 0;
  if (attempt >= MAX_RETRIES || !isSafeToRetry(config)) throw error;
  config.__retryCount = attempt + 1;
  // 300ms, 900ms — proxy "o'ziga kelishi" uchun
  await new Promise((resolve) => setTimeout(resolve, 300 * 3 ** attempt));
  return http.request(config);
});

/** Backend javobini olib, faqat `data` ni qaytaradi */
export async function request<T>(promise: Promise<{ data: T }>): Promise<T> {
  const res = await promise;
  return res.data;
}

/** Xatolik matnini foydalanuvchiga ko'rsatish uchun */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const backendMessage =
      (error.response?.data as { error?: string; message?: string; description?: string } | undefined) ?? {};
    const text = backendMessage.message || backendMessage.error || backendMessage.description;
    if (text) return text;

    switch (error.response?.status) {
      case undefined:
        return 'Serverga ulanib bo‘lmadi';
      case 400:
        return 'Noto‘g‘ri so‘rov';
      case 401:
        return 'Avtorizatsiyadan o‘tilmagan. Qayta kiring';
      case 403:
        return 'Ruxsat yo‘q';
      case 404:
        return 'Ma’lumot topilmadi';
      case 422:
        return 'Ma’lumotlar noto‘g‘ri kiritilgan';
      case 500:
        return 'Serverda ichki xatolik';
    }
  }
  if (error instanceof Error) return error.message;
  return 'Xatolik yuz berdi. Keyinroq urinib ko‘ring';
}

/** `{ page, limit, search }` → faqat bo'sh bo'lmagan qiymatlar */
export function cleanParams<T extends Record<string, unknown>>(params: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '' && v !== 0),
  ) as Partial<T>;
}
