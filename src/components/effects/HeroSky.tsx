import { useEffect, useMemo, useRef } from 'react';
import { useServerClock } from '@/hooks/useServerClock';
import { SKY_PREVIEW } from '@/config/weather';
import { Girih } from '@/components/ui/Ornament';

/**
 * Bosh sahifa hero'sining "tirik osmoni": Toshkent vaqtiga qarab tong / kunduz / oqshom / tun.
 *  - har kun qismining o'z ranglari (qatlamlar 1.6 s da silliq almashadi)
 *  - oqshom va tunda miltillovchi yulduzlar, tunda oy nuri, kunduzi quyosh nuri
 *  - girih naqshining ikki qo'shimcha qatlami kursorga ergashib turli chuqurlikda siljiydi (parallaks)
 * Vaqt — server soati (useServerClock), foydalanuvchi qurilmasining soati xato bo'lsa ham to'g'ri.
 * "Animatsiyalarni o'chirish" / prefers-reduced-motion da yulduzlar miltillamaydi, parallaks o'chadi.
 */
export type DayPhase = 'dawn' | 'day' | 'dusk' | 'night';

export function phaseOfHour(hour: number): DayPhase {
  if (hour >= 5 && hour < 9) return 'dawn';
  if (hour >= 9 && hour < 17) return 'day';
  if (hour >= 17 && hour < 45) return 'dusk';
  return 'night';
}

export function useDayPhase(): { phase: DayPhase; time: string } {
  const clock = useServerClock();
  const phase = SKY_PREVIEW ?? phaseOfHour(Number(clock.hour));
  return { phase, time: `${clock.hour}:${clock.minute}` };
}

/** Har kun qismi uchun osmon gradienti (lojuvard asosida — oq matn doim o'qiladi) */
const SKIES: Record<DayPhase, string> = {
  dawn: 'linear-gradient(165deg, #111c37 0%, #24365f 42%, #6b4a52 78%, #b8794a 100%)',
  day: 'linear-gradient(165deg, #142450 0%, #1f3a78 50%, #2c4f99 100%)',
  dusk: 'linear-gradient(165deg, #0f1733 0%, #2e2452 48%, #6b3350 82%, #9a4a3c 100%)',
  night: 'linear-gradient(165deg, #050913 0%, #0b1328 55%, #111c37 100%)',
};

/** Quyosh / oy nuri: joyi va rangi */
const GLOW: Record<DayPhase, { pos: string; color: string; size: string }> = {
  dawn: { pos: '78% 105%', color: 'rgb(255 196 120 / 0.55)', size: '46rem' },
  day: { pos: '88% -10%', color: 'rgb(255 246 214 / 0.32)', size: '40rem' },
  dusk: { pos: '10% 110%', color: 'rgb(255 140 110 / 0.42)', size: '44rem' },
  night: { pos: '84% 12%', color: 'rgb(214 226 255 / 0.22)', size: '18rem' },
};

const STAR_COUNT = 70;

export function HeroSky({ phase }: { phase: DayPhase }) {
  const ref = useRef<HTMLDivElement>(null);

  // Yulduzlar — bir marta tasodifiy joylashadi (har renderda sakramasin)
  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 85,
        size: Math.random() < 0.85 ? 1 + Math.random() * 1.2 : 2 + Math.random() * 1.5,
        delay: Math.random() * 6,
        duration: 2.5 + Math.random() * 4,
      })),
    [],
  );

  // Parallaks: kursor holati CSS o'zgaruvchiga (-1…1), qatlamlar o'z chuqurligiga ko'ra siljiydi
  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = host.getBoundingClientRect();
        layer.style.setProperty('--px', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
        layer.style.setProperty('--py', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
      });
    };
    const onLeave = () => {
      layer.style.setProperty('--px', '0');
      layer.style.setProperty('--py', '0');
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const showStars = phase === 'night' || phase === 'dusk';

  return (
    <div ref={ref} aria-hidden className="hero-sky pointer-events-none absolute inset-0 overflow-hidden" data-phase={phase}>
      {/* Osmon qatlamlari — faqat faoli ko'rinadi, almashish silliq */}
      {(Object.keys(SKIES) as DayPhase[]).map((p) => (
        <div key={p} className="absolute inset-0 transition-opacity duration-[1600ms]" style={{ background: SKIES[p], opacity: p === phase ? 1 : 0 }} />
      ))}

      {/* Quyosh / oy nuri */}
      {(Object.keys(GLOW) as DayPhase[]).map((p) => (
        <div
          key={`g-${p}`}
          className="absolute inset-0 transition-opacity duration-[1600ms]"
          style={{
            opacity: p === phase ? 1 : 0,
            background: `radial-gradient(circle ${GLOW[p].size} at ${GLOW[p].pos}, ${GLOW[p].color}, transparent 70%)`,
          }}
        />
      ))}

      {/* Oy — tunda, tilla hoshiyali yarim oy */}
      <div
        className="absolute top-[9%] right-[13%] size-14 rounded-full transition-opacity duration-[1600ms] md:size-16"
        style={{ opacity: phase === 'night' ? 0.9 : 0, boxShadow: 'inset -10px 6px 0 0 #f5e9c8', filter: 'drop-shadow(0 0 14px rgb(245 233 200 / 0.45))' }}
      />

      {/* Yulduzlar */}
      <div className="absolute inset-0 transition-opacity duration-[1600ms]" style={{ opacity: showStars ? (phase === 'night' ? 1 : 0.45) : 0 }}>
        {stars.map((s, i) => (
          <span
            key={i}
            className="hero-star absolute rounded-full bg-white"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.duration}s` }}
          />
        ))}
      </div>

      {/* Girih naqshining chuqurlik qatlamlari (parallaks) */}
      <div className="hero-sky__depth absolute -inset-10" style={{ ['--depth' as string]: '14px' }}>
        <Girih className="text-white/[0.035]" fade="radial" size={150} glow={0.25} />
      </div>
      <div className="hero-sky__depth absolute -inset-10" style={{ ['--depth' as string]: '-22px' }}>
        <Girih className="text-tilla-300/[0.05]" fade="left" size={54} glow={0} />
      </div>
    </div>
  );
}
