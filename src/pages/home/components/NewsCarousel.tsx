import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight, Newspaper } from 'lucide-react';
import { Skeleton } from 'antd';
import { usePublicNews } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';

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

  if (isLoading) return <Skeleton.Node active className="!h-[420px] !w-full !rounded-[var(--radius-card)]" />;

  if (!count) {
    return (
      <div className="card grid h-[420px] place-items-center text-muted">
        <Newspaper className="size-10 opacity-40" />
      </div>
    );
  }

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <div
      className="group relative h-[420px] overflow-hidden rounded-[var(--radius-card)] bg-brand-950 shadow-[var(--shadow-card)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <Link
          key={slide.id}
          to="/news"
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
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/95 via-brand-950/40 to-transparent" />
          <h3 className="absolute inset-x-0 bottom-0 p-6 pb-14 text-lg leading-snug font-bold text-white md:text-xl">
            <span className="line-clamp-3">{slide.title}</span>
          </h3>
        </Link>
      ))}

      {count > 1 && (
        <>
          <div className="absolute inset-x-0 bottom-5 flex justify-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-7 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/70'}`}
              />
            ))}
          </div>
          <CarouselButton side="left" onClick={() => go(-1)} />
          <CarouselButton side="right" onClick={() => go(1)} />
        </>
      )}
    </div>
  );
}

function CarouselButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? 'Oldingi' : 'Keyingi'}
      className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 hover:bg-white/30 ${
        side === 'left' ? 'left-4' : 'right-4'
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}
