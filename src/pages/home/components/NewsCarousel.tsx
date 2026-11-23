import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight, Newspaper } from 'lucide-react';
import { Skeleton } from 'antd';
import { usePublicNews } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';
import { useTranslation } from 'react-i18next';

const AUTOPLAY_MS = 5000;

/** Bosh sahifadagi so'nggi 10 ta yangilik karuseli */
export function NewsCarousel() {
  const lang = useLanguageStore((s) => s.lang);
  const { data, isLoading } = usePublicNews({ page: 1, limit: 10 });
  const slides = (data?.items ?? []).slice(0, 10).map((item) => ({
    id: item.id,
    title: pickLocalized(item, 'title', lang),
    image: pickLocalized(item, 'image', lang),
  }));

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  if (isLoading) return <Skeleton.Node active className="!h-[460px] !w-full !rounded-xl" />;

  if (!count) {
    return (
      <div className="card grid h-[460px] place-items-center text-muted">
        <Newspaper className="size-10 opacity-40" />
      </div>
    );
  }

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <div
      className="group relative h-[460px] overflow-hidden rounded-xl bg-brand-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <Link
          key={slide.id}
          to={`/news/${slide.id}`}
          aria-hidden={i !== index}
          tabIndex={i === index ? 0 : -1}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          {slide.image && (
            <img
              src={slide.image}
              alt={slide.title}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`size-full object-cover transition-transform duration-[6000ms] ease-out ${i === index ? 'scale-105' : 'scale-100'}`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 pb-16 md:p-8 md:pb-16">
            <span aria-hidden className="mb-4 block h-[3px] w-12 bg-tilla-400" />
            <h3 className="max-w-2xl font-display text-xl leading-snug font-semibold text-white md:text-2xl">
              <span className="line-clamp-3">{slide.title}</span>
            </h3>
          </div>
        </Link>
      ))}

      {count > 1 && (
        <>
          <div className="absolute inset-x-6 bottom-6 flex items-center gap-4 md:inset-x-8">
            <span className="font-display text-sm text-white tabular-nums">
              {String(index + 1).padStart(2, '0')}
              <span className="text-white/45"> / {String(count).padStart(2, '0')}</span>
            </span>
            <div className="flex flex-1 gap-1">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`${i + 1}`}
                  onClick={() => setIndex(i)}
                  className="group/dot flex-1 py-2"
                >
                  <span className={`block h-0.5 transition-colors ${i === index ? 'bg-tilla-300' : 'bg-white/25 group-hover/dot:bg-white/60'}`} />
                </button>
              ))}
            </div>
          </div>
          <CarouselButton side="left" onClick={() => go(-1)} />
          <CarouselButton side="right" onClick={() => go(1)} />
        </>
      )}
    </div>
  );
}

function CarouselButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const { t } = useTranslation();
  const Icon = side === 'left' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? t('UI.PREV') : t('UI.NEXT')}
      className={`absolute top-6 grid size-10 place-items-center rounded-full border border-white/25 bg-brand-950/40 text-white backdrop-blur-md transition hover:border-tilla-300 hover:text-tilla-200 ${
        side === 'left' ? 'right-[4.25rem]' : 'right-6'
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}
