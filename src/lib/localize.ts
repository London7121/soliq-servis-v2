import type { Lang } from '@/stores/language.store';

/**
 * Backenddan keladigan ko'p tilli maydonlar: `title_uz`, `title_ru`, `title_en`.
 * `pickLocalized(item, 'title', 'ru')` → item.title_ru, bo'lmasa boshqa tildagisi.
 */
export function pickLocalized(item: object | null | undefined, field: string, lang: Lang): string {
  if (!item) return '';
  const record = item as Record<string, unknown>;
  const order: Lang[] = [lang, 'ru', 'uz', 'en'];
  for (const l of order) {
    const value = record[`${field}_${l}`];
    if (typeof value === 'string' && value.trim()) return value;
  }
  const plain = record[field];
  return typeof plain === 'string' ? plain : '';
}

/** `{ uz, ru, en }` ko'rinishidagi statik matnlar uchun */
export type LocalizedText = Partial<Record<Lang, string>> & { uz: string };

export function tl(text: LocalizedText | string | undefined, lang: Lang): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return text[lang] || text.uz;
}

/** Rasm manzili ekanini tekshirish (reklama/yangilik rasmlari) */
export function isImageUrl(src?: string | null): src is string {
  if (!src) return false;
  if (src.startsWith('data:image')) return true;
  return /\.(png|jpe?g|gif|webp|svg|avif)(\?.*)?$/i.test(src);
}
