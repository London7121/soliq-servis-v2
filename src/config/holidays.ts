/**
 * 🎉 Bayram rejimlari — sanaga qarab AVTOMATIK yoqiladi (Asia/Tashkent vaqti).
 *
 * O'chirish:          HOLIDAYS_ENABLED = false
 * Oldindan ko'rish:   HOLIDAY_PREVIEW = 'navruz' | 'independence' | 'constitution'  (sanadan qat'i nazar)
 *                     Ko'rib bo'lgach yana null qiling!
 *
 * Bayram davrida qor (config/weather.ts) o'rniga bayram effekti ko'rsatiladi.
 * Tabrik matnlari tarjimada: HOLIDAY.<KEY>.
 */
export const HOLIDAYS_ENABLED = true;

export const HOLIDAY_PREVIEW: HolidayKey | null = null;

export type HolidayKey = 'navruz' | 'independence' | 'constitution';
export type HolidayEffect = 'petals' | 'confetti' | 'none';

export interface Holiday {
  key: HolidayKey;
  /** [oy, kun] — boshlanish va tugash (ikkalasi ham kiradi) */
  from: [number, number];
  to: [number, number];
  effect: HolidayEffect;
}

export const HOLIDAYS: Holiday[] = [
  // Navro'z — o'rik gullari yog'adi
  { key: 'navruz', from: [3, 19], to: [3, 23], effect: 'petals' },
  // Mustaqillik kuni — bayroq ranglaridagi konfetti
  { key: 'independence', from: [8, 30], to: [9, 2], effect: 'confetti' },
  // Konstitutsiya kuni — faqat tabrik lentasi
  { key: 'constitution', from: [12, 7], to: [12, 9], effect: 'none' },
];
