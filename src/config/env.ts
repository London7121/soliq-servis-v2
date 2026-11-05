/**
 * Muhit sozlamalari. Qiymatlarni `.env` / `.env.local` fayllari orqali o'zgartirish mumkin:
 *   VITE_API_URL=https://soliq-servis.uz/api/v1
 */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? 'https://soliq-servis.uz/api/v1',
  isDev: import.meta.env.DEV,
} as const;
