import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { ArrowRight, History, X } from 'lucide-react';
import { useRecentStore } from '@/stores/recent.store';

/** "5 daqiqa oldin" — tarjimadan (brauzerlarning Intl'ida o'zbek tili har doim ham yo'q) */
function timeAgo(at: number, t: TFunction) {
  const min = Math.floor((Date.now() - at) / 60000);
  if (min < 1) return t('HOME.RECENT.JUST_NOW');
  if (min < 60) return t('HOME.RECENT.MINUTES', { count: min });
  const hours = Math.floor(min / 60);
  if (hours < 24) return t('HOME.RECENT.HOURS', { count: hours });
  return t('HOME.RECENT.DAYS', { count: Math.floor(hours / 24) });
}

/**
 * Bosh sahifadagi "Davom ettiring" lentasi: tashrif buyuruvchi yaqinda ochgan sahifalar.
 * Ro'yxat bo'sh bo'lsa (birinchi tashrif) umuman ko'rinmaydi. Ma'lumot faqat brauzerda (stores/recent.store).
 */
export function RecentStrip() {
  const { t } = useTranslation();
  const pages = useRecentStore((s) => s.pages).slice(0, 6);
  const clear = useRecentStore((s) => s.clear);

  if (!pages.length) return null;

  return (
    <div className="animate-fade-up">
      <div className="mb-3 flex items-center gap-3">
        <span className="grid size-8 place-items-center rounded-full bg-tilla-400/15 text-tilla-600 dark:text-tilla-300">
          <History className="size-4" />
        </span>
        <p className="text-xs font-semibold tracking-[0.16em] text-tilla-700 uppercase dark:text-tilla-300">{t('HOME.RECENT.TITLE')}</p>
        <span className="h-px flex-1 bg-gradient-to-r from-tilla-400/50 to-transparent" />
        <button
          type="button"
          onClick={clear}
          aria-label={t('SEARCH.CLEAR_RECENT')}
          title={t('SEARCH.CLEAR_RECENT')}
          className="grid size-7 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-ink"
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
        {pages.map((p, i) => (
          <Link
            key={p.path}
            to={p.path}
            className="group relative flex w-60 shrink-0 animate-fade-up flex-col overflow-hidden rounded-xl border border-line bg-surface px-4 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 w-[3px] origin-bottom scale-y-0 bg-tilla-400 transition-transform duration-300 group-hover:scale-y-100"
            />
            <span className="line-clamp-1 text-sm font-semibold text-ink">{p.title}</span>
            <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted">
              {timeAgo(p.at, t)}
              <ArrowRight className="size-3.5 text-tilla-500 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
