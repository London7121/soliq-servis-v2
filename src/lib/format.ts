import dayjs from 'dayjs';

/** 1200000 → "1 200 000" */
export function formatNumber(value: number | string | null | undefined): string {
  const n = typeof value === 'string' ? Number(value) : value;
  if (n === null || n === undefined || Number.isNaN(n)) return '';
  return new Intl.NumberFormat('ru-RU').format(n).replace(/ /g, ' ');
}

/** "2026-11-05T10:00:00Z" → "05.11.2026" */
export function formatDate(value: string | number | Date | null | undefined, pattern = 'DD.MM.YYYY'): string {
  if (!value) return '';
  const d = dayjs(value);
  return d.isValid() ? d.format(pattern) : '';
}

export function formatDateTime(value: string | number | Date | null | undefined): string {
  return formatDate(value, 'DD.MM.YYYY HH:mm');
}

/** HTML teglardan tozalangan qisqa matn (kartochkalar uchun) */
export function stripHtml(html: string | undefined, maxLength?: number): string {
  if (!html) return '';
  const text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return maxLength && text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}

/** Fayl hajmi: 1536 → "1.5 KB" */
export function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let i = 0;
  while (size >= 1024 && i < units.length - 1) {
    size /= 1024;
    i++;
  }
  return `${size.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}
