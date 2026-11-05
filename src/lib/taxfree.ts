/**
 * Tax Free hisob-kitobi.
 * QQS stavkasi 12%: summaning QQS qismi = summa − summa / 1.12;
 * sayyohga shu QQSning 85% qaytariladi. Minimal xarid — 300 000 so'm.
 */
export const TAXFREE_MIN_UZS = 300_000;
export const VAT_RATE = 0.12;
export const REFUND_SHARE = 0.85;

/** Qaytariladigan summa (shu valyutada). Minimal summadan kam bo'lsa — 0 */
export function calcRefund(amount: number | null, amountUzs: number | null): number {
  if (amount === null || amountUzs === null || amountUzs < TAXFREE_MIN_UZS) return 0;
  return +((amount - amount / (1 + VAT_RATE)) * REFUND_SHARE).toFixed(2);
}

/** 1234567.8 → "1 234 567.80" (fractionDigits=2) yoki "1 234 568" */
export function formatAmount(value: number | null, fractionDigits = 0): string {
  if (value === null || Number.isNaN(value)) return '';
  const [int, dec] = value.toFixed(fractionDigits).split('.');
  const grouped = int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return dec ? `${grouped}.${dec}` : grouped;
}

/** Foydalanuvchi kiritgan "1 234,5" → "1234.5" */
export function normalizeDecimal(value: string): string {
  let cleaned = value.replace(/\s/g, '').replace(/,/g, '.').replace(/[^\d.]/g, '');
  const dot = cleaned.indexOf('.');
  if (dot !== -1) cleaned = cleaned.slice(0, dot + 1) + cleaned.slice(dot + 1).replace(/\./g, '');
  return cleaned;
}
