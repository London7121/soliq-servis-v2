import { useEffect, useState } from 'react';
import { fetchServerTime } from '@/api/external.api';

/**
 * Server vaqti: navbar soati foydalanuvchi kompyuterining soatiga emas, serverga qaraydi.
 * Server vaqti bir marta olinadi, keyin performance.now() bilan oldinga yuritiladi —
 * u monoton, foydalanuvchi qurilma soatini o'zgartirsa ham sakramaydi.
 *
 * So'rov axios emas, fetch bilan: fon sinxronizatsiyasi progress-bar va xato xabarlariga tegmaydi.
 */
const RESYNC_MS = 10 * 60 * 1000;

const clock = {
  serverMsAtSync: null as number | null,
  perfAtSync: 0,
  timeZone: 'Asia/Tashkent',
  pending: null as Promise<void> | null,

  now(): number {
    if (this.serverMsAtSync === null) return Date.now();
    return this.serverMsAtSync + (performance.now() - this.perfAtSync);
  },

  /** Bir nechta komponent bir vaqtda so'rasa ham bitta so'rov ketadi */
  sync(): Promise<void> {
    this.pending ??= this.request().finally(() => (this.pending = null));
    return this.pending;
  },

  async request() {
    const sentAt = performance.now();
    try {
      const result = await fetchServerTime();
      // Javob yo'lda o'tgan vaqtning yarmi — server vaqtni shu o'rtada yozgan deb olamiz
      const midpoint = (sentAt + performance.now()) / 2;
      if (result.timeZone && isValidTimeZone(result.timeZone)) this.timeZone = result.timeZone;
      const serverMs = result.unixMs ?? result.dateHeaderMs;
      if (serverMs !== undefined) {
        this.serverMsAtSync = serverMs;
        this.perfAtSync = midpoint;
      }
    } catch {
      // Tarmoq xatosi — oldingi sinxronlash bilan davom etamiz
    }
  },
};

function isValidTimeZone(timeZone: string) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone });
    return true;
  } catch {
    return false;
  }
}

// Uyqu rejimidan qaytganda / internet qaytganda qayta sinxronlash
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && void clock.sync());
  window.addEventListener('online', () => void clock.sync());
}

export interface ZonedTime {
  hour: string;
  minute: string;
  second: string;
  /** 0 = yakshanba */
  weekday: number;
  day: number;
  /** 0 = yanvar */
  month: number;
  year: number;
  ms: number;
  timeZone: string;
}

const WEEKDAYS_EN_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function zonedParts(ms: number, timeZone: string): ZonedTime {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    weekday: 'short',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(ms);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    hour: get('hour').padStart(2, '0'),
    minute: get('minute').padStart(2, '0'),
    second: get('second').padStart(2, '0'),
    weekday: WEEKDAYS_EN_SHORT.indexOf(get('weekday')),
    day: Number(get('day')),
    month: Number(get('month')) - 1,
    year: Number(get('year')),
    ms,
    timeZone,
  };
}

/** Har sekundda yangilanadigan server vaqti (Asia/Tashkent zonasida) */
export function useServerClock(): ZonedTime {
  const [time, setTime] = useState(() => zonedParts(clock.now(), clock.timeZone));

  useEffect(() => {
    let tickTimer: number;
    const tick = () => {
      setTime(zonedParts(clock.now(), clock.timeZone));
      // Server vaqtidagi sekund almashinuviga to'g'rilab yangilanadi
      tickTimer = window.setTimeout(tick, 1000 - (clock.now() % 1000));
    };
    tick();
    void clock.sync().then(() => setTime(zonedParts(clock.now(), clock.timeZone)));
    const resync = window.setInterval(() => void clock.sync(), RESYNC_MS);
    return () => {
      window.clearTimeout(tickTimer);
      window.clearInterval(resync);
    };
  }, []);

  return time;
}
