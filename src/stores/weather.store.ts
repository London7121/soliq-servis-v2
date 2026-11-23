import { create } from 'zustand';
import { SNOW_ENABLED, SNOW_INTENSITY } from '@/config/weather';
import { HOLIDAYS, HOLIDAYS_ENABLED, HOLIDAY_PREVIEW, type Holiday } from '@/config/holidays';

/**
 * Sahifa ustidagi effekt (qor yoki bayram) holati.
 *   effect   — hozir qaysi effekt: bayram effekti (sanaga qarab, config/holidays.ts) qordan ustun;
 *              qor — config/weather.ts dan qo'lda boshqariladi
 *   holiday  — faol bayram (tabrik lentasi uchun), bo'lmasa null
 *   userOff  — tashrif buyuruvchi effektni o'zi o'chirgan (localStorage)
 */
export type WeatherEffect = 'snow' | 'petals' | 'confetti' | 'off';
export type WeatherIntensity = 'light' | 'medium' | 'heavy';

const USER_OFF_KEY = 'weather_off';

function tashkentMonthDay(): [number, number] {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tashkent', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
  return [Number(parts.find((p) => p.type === 'month')?.value), Number(parts.find((p) => p.type === 'day')?.value)];
}

/** Sana oralig'ida (yil oxiridan o'tuvchi oraliqlar ham to'g'ri: 12-30 … 01-02) */
function inRange([m, d]: [number, number], h: Holiday) {
  const v = m * 100 + d;
  const from = h.from[0] * 100 + h.from[1];
  const to = h.to[0] * 100 + h.to[1];
  return from <= to ? v >= from && v <= to : v >= from || v <= to;
}

function activeHoliday(): Holiday | null {
  if (HOLIDAY_PREVIEW) return HOLIDAYS.find((h) => h.key === HOLIDAY_PREVIEW) ?? null;
  if (!HOLIDAYS_ENABLED) return null;
  const today = tashkentMonthDay();
  return HOLIDAYS.find((h) => inRange(today, h)) ?? null;
}

function readUserOff(): boolean {
  try {
    return localStorage.getItem(USER_OFF_KEY) === '1';
  } catch {
    return false;
  }
}

const holiday = activeHoliday();
const holidayEffect = holiday && holiday.effect !== 'none' ? holiday.effect : null;

interface WeatherState {
  effect: WeatherEffect;
  intensity: WeatherIntensity;
  holiday: Holiday | null;
  userOff: boolean;
  setUserOff: (off: boolean) => void;
}

export const useWeatherStore = create<WeatherState>()((set) => ({
  effect: holidayEffect ?? (SNOW_ENABLED ? 'snow' : 'off'),
  intensity: SNOW_INTENSITY,
  holiday,
  userOff: readUserOff(),
  setUserOff: (off) => {
    try {
      if (off) localStorage.setItem(USER_OFF_KEY, '1');
      else localStorage.removeItem(USER_OFF_KEY);
    } catch {
      /* storage bloklangan */
    }
    set({ userOff: off });
  },
}));
