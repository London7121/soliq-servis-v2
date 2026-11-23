import { CalendarDays } from 'lucide-react';
import dayjs from 'dayjs';
import { pickLocalized } from '@/lib/localize';
import type { Lang } from '@/stores/language.store';
import type { NewsItem } from '@/api/news.api';

/** Yangiliklar ro'yxati va yangilik sahifasi uchun umumiy ko'rinish modeli */
export interface NewsView {
  id: number;
  title: string;
  body: string;
  image: string;
  /** Backend sanani bir kun keyin saqlaydi — eski versiyadagidek bir kun ayiramiz */
  date?: string;
}

export function toNewsView(item: NewsItem, lang: Lang): NewsView {
  const created = item.created_at || item.createdAt;
  const d = created ? dayjs(created) : null;
  return {
    id: item.id,
    title: pickLocalized(item, 'title', lang),
    body: pickLocalized(item, 'body', lang),
    image: pickLocalized(item, 'image', lang),
    date: d && d.isValid() && d.year() > 1 ? d.subtract(1, 'day').format('D MMM YYYY') : undefined,
  };
}

export const paragraphs = (body: string) => body.split(/\n+/).filter((p) => p.trim());

export function DateBadge({ date, light = false }: { date?: string; light?: boolean }) {
  if (!date) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        light ? 'bg-black/45 text-white backdrop-blur' : 'bg-tilla-50 text-tilla-700 dark:bg-tilla-500/10 dark:text-tilla-300'
      }`}
    >
      <CalendarDays className="size-3.5" />
      {date}
    </span>
  );
}
