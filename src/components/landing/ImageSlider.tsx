import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageSliderProps {
  images: string[];
  /** Avtomatik almashish oralig'i, ms */
  interval?: number;
  className?: string;
  /** Rasm sig'dirish usuli */
  fit?: 'contain' | 'cover';
}

/** Oddiy avtomatik aylanuvchi rasm slayderi (o'q tugmalari va nuqtalar bilan) */
export function ImageSlider({ images, interval = 3000, className = '', fit = 'contain' }: ImageSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [paused, count, interval, index]);

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <div
      className={`group relative overflow-hidden rounded-[var(--radius-card)] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex h-full transition-transform duration-700 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`h-full w-full shrink-0 ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
          />
        ))}
      </div>

      {count > 1 && (
        <>
          {(['left', 'right'] as const).map((side) => {
            const Icon = side === 'left' ? ChevronLeft : ChevronRight;
            return (
              <button
                key={side}
                type="button"
                aria-label={side === 'left' ? 'Oldingi' : 'Keyingi'}
                onClick={() => go(side === 'left' ? -1 : 1)}
                className={`absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-black/50 ${
                  side === 'left' ? 'left-3' : 'right-3'
                }`}
              >
                <Icon className="size-5" />
              </button>
            );
          })}
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
