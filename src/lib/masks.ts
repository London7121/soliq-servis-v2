/**
 * Kiritish maydonlari uchun maskalar.
 */

/** "901234567" → "90 123-45-67" (9 ta raqam, +998 siz) */
export function maskUzPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 9);
  let out = digits.slice(0, 2);
  if (digits.length >= 3) out += ` ${digits.slice(2, 5)}`;
  if (digits.length >= 6) out += `-${digits.slice(5, 7)}`;
  if (digits.length >= 8) out += `-${digits.slice(7, 9)}`;
  return out;
}

export const UZ_PHONE_PATTERN = /^\d{2} \d{3}-\d{2}-\d{2}$/;

/** Faqat raqamlar, `max` tagacha (JSHSHIR — 14, STIR — 9) */
export function digitsOnly(value: string, max: number): string {
  return value.replace(/\D/g, '').slice(0, max);
}

/** antd Form uchun: `getValueFromEvent={eventValue(maskUzPhone)}` */
export const eventValue =
  (mask: (v: string) => string) =>
  (e: { target: { value: string } }): string =>
    mask(e.target.value);
