import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

/**
 * Server vaqti: navbar soati foydalanuvchi kompyuterining soatiga emas, serverga qaraydi.
 * Server vaqti bir marta olinadi, keyin performance.now() bilan oldinga yuritiladi.
 * performance.now() monoton — foydalanuvchi qurilma soatini o'zgartirsa ham sakramaydi,
 * shuning uchun saytdagi soat qurilma soatiga umuman bog'liq emas (Date.now() faqat
 * server javob bermagan holatda ishlatiladi).
 *
 * So'rov HttpClient emas, `fetch` bilan yuboriladi: LoadingInterceptor har so'rovda
 * global loader'ni chiqaradi, auth.interceptor esa xatoda toast ko'rsatadi —
 * fon sinxronizatsiyasi ikkalasiga ham tegmasligi kerak.
 */
@Injectable({ providedIn: 'root' })
export class ServerTimeService {
  /** Oxirgi sinxronlashdagi server vaqti (ms) va o'sha paytdagi performance.now() */
  private serverMsAtSync: number | null = null;
  private perfAtSync = 0;
  /** Soat ko'rsatiladigan zona; server javobidan keladi */
  timeZone = 'Asia/Tashkent';

  constructor() {
    // Uyqu rejimida ba'zi brauzerlarda performance.now() to'xtab turadi —
    // sahifaga qaytilganda server vaqtini qayta olamiz
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && this.sync());
      window.addEventListener('online', () => this.sync());
    }
  }

  now(): number {
    if (this.serverMsAtSync === null) return Date.now();
    return this.serverMsAtSync + (performance.now() - this.perfAtSync);
  }

  /** Bir nechta soat bir vaqtda so'rasa ham bitta so'rov ketadi */
  sync(): Promise<void> {
    this.pending ??= this.request().finally(() => (this.pending = null));
    return this.pending;
  }

  private pending: Promise<void> | null = null;

  private async request(): Promise<void> {
    const sentAt = performance.now();
    try {
      const res = await fetch(environment.apiUrl + '/public/time', { cache: 'no-store' });
      // Javob yo'lda o'tgan vaqtning yarmi — server vaqtni shu o'rtada yozgan deb olamiz
      const midpoint = (sentAt + performance.now()) / 2;

      let serverMs: number | undefined;
      if (res.ok) {
        const data = (await res.json())?.data;
        if (typeof data?.unix_ms === 'number') serverMs = data.unix_ms;
        if (typeof data?.timezone === 'string' && isValidTimeZone(data.timezone)) this.timeZone = data.timezone;
      }
      // Endpoint bo'lmasa ham har javobda serverning Date sarlavhasi bor (sekund aniqligida)
      if (serverMs === undefined) {
        const date = Date.parse(res.headers.get('Date') || '');
        if (Number.isFinite(date)) serverMs = date + 500;
      }
      if (serverMs !== undefined) {
        this.serverMsAtSync = serverMs;
        this.perfAtSync = midpoint;
      }
    } catch {
      // Tarmoq xatosi — oldingi sinxronlash bilan davom etamiz
    }
  }
}

function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone });
    return true;
  } catch {
    return false;
  }
}
