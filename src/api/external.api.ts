import { env } from '@/config/env';

/**
 * axios'siz `fetch` so'rovlar: global progress-bar va xato xabarlariga tegmaydigan
 * fon so'rovlari hamda tashqi servislar.
 */

export interface ServerTime {
  /** Server vaqti, ms */
  unixMs?: number;
  timeZone?: string;
  /** Javobning `Date` sarlavhasi, ms (endpoint ma'lumot qaytarmasa zaxira) */
  dateHeaderMs?: number;
}

/** GET /public/time — navbar soati uchun server vaqti */
export async function fetchServerTime(): Promise<ServerTime> {
  const res = await fetch(`${env.apiUrl}/public/time`, { cache: 'no-store' });
  const result: ServerTime = {};
  if (res.ok) {
    const data = (await res.json().catch(() => null))?.data;
    if (typeof data?.unix_ms === 'number') result.unixMs = data.unix_ms;
    if (typeof data?.timezone === 'string') result.timeZone = data.timezone;
  }
  const date = Date.parse(res.headers.get('Date') ?? '');
  if (Number.isFinite(date)) result.dateHeaderMs = date + 500;
  return result;
}

export interface CbuRate {
  Ccy: string;
  Rate: string;
  /** Kechagi kursga nisbatan o'zgarish */
  Diff: string;
  Nominal: string;
  Date: string;
  CcyNm_EN?: string;
}

/** O'zbekiston Markaziy banki valyuta kurslari (Tax-Free kalkulyatori) */
export async function fetchCbuRates(): Promise<CbuRate[]> {
  const res = await fetch('https://cbu.uz/uz/arkhiv-kursov-valyut/json/');
  if (!res.ok) throw new Error(`CBU: ${res.status}`);
  return res.json();
}

/** `public/assets/data/*.json` statik fayllarini o'qish */
export async function fetchStaticJson<T>(path: string): Promise<T> {
  const res = await fetch(`/assets/data/${path}`, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}
