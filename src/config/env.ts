/**
 * Muhit sozlamalari. Qiymatlarni `.env` / `.env.local` fayllari orqali o'zgartirish mumkin:
 *   VITE_API_URL=https://soliq-servis.uz/api/v1
 */
export const env = {
  /**
   * Dev rejimda so'rovlar Vite proxy orqali ketadi (vite.config.ts → server.proxy):
   * backend `Access-Control-Allow-Origin: *` qaytaradi, cookie bilan so'rovni brauzer
   * boshqa domendan qabul qilmaydi. Production'da sayt va API bitta domenda.
   */
  apiUrl: import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? '/api/v1' : 'https://soliq-servis.uz/api/v1'),
  isDev: import.meta.env.DEV,
} as const;
