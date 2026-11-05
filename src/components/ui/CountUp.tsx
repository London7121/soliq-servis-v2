import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { formatNumber } from '@/lib/format';

interface CountUpProps {
  end: number;
  /** Davomiylik, sekund */
  duration?: number;
  className?: string;
}

/** Ekranga chiqqanda 0 dan `end` gacha sanaydigan raqam ("804 071") */
export function CountUp({ end, duration = 2.5, className }: CountUpProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      // easeOutExpo — boshida tez, oxirida sekin
      const eased = progress === 1 ? 1 : 1 - 2 ** (-10 * progress);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, end, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {formatNumber(value)}
    </span>
  );
}
