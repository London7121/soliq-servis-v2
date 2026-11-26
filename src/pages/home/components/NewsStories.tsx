import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { usePublicNews } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';
import { formatDate } from '@/lib/format';

/**
 * Yangiliklar "story" ko'rinishida (Instagram'dagidek):
 *  - bosh sahifa hero'sining chap tepasida (tone="dark") so'nggi yangiliklar dumaloq rasmlar bo'lib turadi; ko'rilmaganlari tilla-firuza halqada,
 *    ko'rilganlari kulrang (localStorage — faqat shu brauzerda);
 *  - bosilganda to'liq ekranli ko'rish oynasi: tepada progress chiziqlari, har biri 6 s da o'zi o'tadi;
 *    chap/o'ng yarmini bosish yoki ← → — oldingi/keyingi, bosib turish yoki Bo'sh joy — pauza, Esc — yopish.
 * Ma'lumot NewsCarousel bilan bir xil so'rov (TanStack keshidan, qo'shimcha so'rov ketmaydi).
 */
const STORY_COUNT = 6;
const STORY_MS = 6000;
const SEEN_KEY = 'news_stories_seen';

interface Story {
  id: number;
  title: string;
  image?: string;
  date?: string;
}

function loadSeen(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function NewsStories({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const dark = tone === 'dark';
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { data } = usePublicNews({ page: 1, limit: 10 });
  const [seen, setSeen] = useState<number[]>(loadSeen);
  const [open, setOpen] = useState<number | null>(null);

  const stories: Story[] = (data?.items ?? []).slice(0, STORY_COUNT).map((item) => ({
    id: item.id,
    title: pickLocalized(item, 'title', lang),
    image: pickLocalized(item, 'image', lang) || undefined,
    date: item.publishDate ?? item.createdAt ?? item.created_at,
  }));

  const markSeen = useCallback((id: number) => {
    setSeen((prev) => {
      if (prev.includes(id)) return prev;
      const next = [id, ...prev].slice(0, 60);
      try {
        localStorage.setItem(SEEN_KEY, JSON.stringify(next));
      } catch {
        /* saqlanmasa ham ishlayveradi */
      }
      return next;
    });
  }, []);

  if (stories.length < 2) return null;

  return (
    <>
      <div className={`-mx-1 flex gap-3.5 overflow-x-auto px-1 pt-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`} role="list" aria-label={t('HOME.STORIES.TITLE')}>
        {stories.map((s, i) => {
          const isSeen = seen.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              role="listitem"
              onClick={() => setOpen(i)}
              className={`group flex shrink-0 animate-fade-up flex-col items-center gap-2 text-center ${dark ? 'w-[4.5rem]' : 'w-[5.25rem]'}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <span
                className={`story-ring relative grid place-items-center rounded-full p-[2.5px] ${dark ? 'size-[3.9rem]' : 'size-[4.75rem]'} ${isSeen ? 'is-seen' : ''} ${dark ? 'on-dark' : ''}`}
              >
                <span
                  className={`block size-full overflow-hidden rounded-full border-[3px] bg-brand-900 ${dark ? 'border-brand-950' : 'border-surface'}`}
                >
                  {s.image && (
                    <img
                      src={s.image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  )}
                </span>
                {i === 0 && !isSeen && (
                  <span className="absolute -bottom-1 rounded-full bg-tilla-400 px-2 py-px text-[10px] font-bold tracking-wide text-brand-950 uppercase shadow">
                    {t('HOME.STORIES.NEW')}
                  </span>
                )}
              </span>
              <span
                className={`line-clamp-2 text-[11px] leading-tight ${
                  dark ? (isSeen ? 'text-white/45' : 'font-medium text-white/85') : isSeen ? 'text-muted' : 'font-medium text-ink'
                }`}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      {open !== null &&
        createPortal(<StoryViewer stories={stories} start={open} onSeen={markSeen} onClose={() => setOpen(null)} />, document.body)}
    </>
  );
}

function StoryViewer({
  stories,
  start,
  onSeen,
  onClose,
}: {
  stories: Story[];
  start: number;
  onSeen: (id: number) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(start);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const story = stories[index];

  const next = useCallback(() => {
    if (index >= stories.length - 1) onClose();
    else setIndex(index + 1);
  }, [index, stories.length, onClose]);
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  useEffect(() => onSeen(story.id), [story.id, onSeen]);
  useEffect(() => setProgress(0), [index]);

  // Taymer: pauzada to'xtaydi, keyin qolgan joyidan davom etadi
  useEffect(() => {
    if (paused) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setProgress((p) => {
        const v = p + dt / STORY_MS;
        return v >= 1 ? 1 : v;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, index]);

  useEffect(() => {
    if (progress >= 1) next();
  }, [progress, next]);

  // Klaviatura, sahifa scroll'ini to'xtatish, fokus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [next, prev, onClose]);

  // Bosib turish — pauza; qisqa bosish — chap/o'ng yarmiga qarab oldingi/keyingi
  const pressAt = useRef(0);
  const onPointerDown = () => {
    pressAt.current = performance.now();
    setPaused(true);
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    setPaused(false);
    if (performance.now() - pressAt.current > 250) return;
    const box = e.currentTarget.getBoundingClientRect();
    if (e.clientX - box.left < box.width / 3) prev();
    else next();
  };

  return (
    <div
      className="story-viewer fixed inset-0 z-[200] grid place-items-center bg-brand-950/92 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
    >
      {/* fon: joriy rasm kuchli xiralashtirilgan */}
      {story.image && (
        <img src={story.image} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-25 blur-3xl" />
      )}

      <button
        type="button"
        onClick={prev}
        disabled={index === 0}
        aria-label={t('UI.PREV')}
        className="absolute left-4 z-10 hidden size-12 place-items-center glass rounded-full text-white hover:text-tilla-200 disabled:opacity-25 md:grid lg:left-[calc(50%-260px-5rem)]"
      >
        <ChevronLeft className="size-6" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label={t('UI.NEXT')}
        className="absolute right-4 z-10 hidden size-12 place-items-center glass rounded-full text-white hover:text-tilla-200 md:grid lg:right-[calc(50%-260px-5rem)]"
      >
        <ChevronRight className="size-6" />
      </button>

      <div className="relative h-full max-h-[920px] w-full max-w-[520px] overflow-hidden bg-brand-950 text-white shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] md:h-[92vh] md:rounded-2xl">
        {/* rasm (sekin kattalashadi — "Ken Burns") */}
        {story.image && (
          <img
            key={story.id}
            src={story.image}
            alt=""
            className="story-kenburns absolute inset-0 size-full object-cover"
            style={{ animationPlayState: paused ? 'paused' : 'running' }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/80 via-transparent to-brand-950" />

        {/* bosish/bosib turish maydoni */}
        <div className="absolute inset-0" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerLeave={() => setPaused(false)} />

        {/* progress chiziqlari */}
        <div className="absolute inset-x-3 top-3 flex gap-1.5">
          {stories.map((s, i) => (
            <span key={s.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
              <span
                className="block h-full origin-left rounded-full bg-gradient-to-r from-tilla-300 to-tilla-200"
                style={{ transform: `scaleX(${i < index ? 1 : i === index ? progress : 0})` }}
              />
            </span>
          ))}
        </div>

        {/* tepa: sana + boshqaruv */}
        <div className="absolute inset-x-4 top-7 flex items-center gap-3">
          <img src="/assets/images/icons/logo.svg" alt="" className="size-9 rounded-full bg-white p-0.5" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-sm font-semibold">Soliq-servis</p>
            {story.date && <p className="text-xs text-white/60">{formatDate(story.date)}</p>}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t('HOME.STORIES.PLAY') : t('HOME.STORIES.PAUSE')}
            className="relative z-10 grid size-9 place-items-center rounded-full text-white/85 transition hover:bg-white/10"
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('UI.CLOSE')}
            className="relative z-10 grid size-9 place-items-center rounded-full text-white/85 transition hover:bg-white/10"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* past: sarlavha + "To'liq o'qish" */}
        <div key={`t-${story.id}`} className="absolute inset-x-0 bottom-0 p-6 pb-8">
          <span aria-hidden className="mb-4 block h-[3px] w-12 animate-fade-up bg-tilla-400" />
          <h2 className="animate-fade-up font-display text-2xl leading-snug font-semibold [animation-delay:80ms] md:text-[1.7rem]">
            <span className="line-clamp-5">{story.title}</span>
          </h2>
          <Link
            to={`/news/${story.id}`}
            onClick={onClose}
            className="relative z-10 mt-6 inline-flex animate-fade-up items-center gap-2 rounded-full bg-tilla-400 px-5 py-2.5 text-sm font-semibold text-brand-950 transition [animation-delay:160ms] hover:bg-tilla-300"
          >
            {t('HOME.STORIES.READ')}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
