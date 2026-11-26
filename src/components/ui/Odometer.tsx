import { useInView } from '@/hooks/useInView';
import { formatNumber } from '@/lib/format';

/**
 * "Odometr" raqam: ekranga chiqqanda har bir raqam ustuni 0…9 bo'ylab aylanib, o'z joyida to'xtaydi
 * (o'ngdagi raqamlar biroz kechroq — mashina hisoblagichidek). Ekran o'quvchilar uchun to'liq qiymat aria-label'da.
 * Animatsiyalar o'chirilganda (prefers-reduced-motion / a11y) darhol yakuniy qiymat ko'rinadi — index.css → .odo-col.
 */
export function Odometer({ value, className = '' }: { value: number; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const text = formatNumber(value);
  let digitIndex = 0;

  return (
    <span ref={ref} className={`inline-flex tabular-nums ${className}`} aria-label={text} role="img">
      {[...text].map((ch, i) => {
        if (!/\d/.test(ch)) {
          return (
            <span key={i} aria-hidden className="inline-block w-[0.3em]">
              {' '}
            </span>
          );
        }
        const d = Number(ch);
        const order = digitIndex++;
        return (
          <span key={i} aria-hidden className="odo-cell relative inline-block h-[1em] overflow-hidden leading-none">
            <span
              className="odo-col block"
              style={{
                // ustunda 20 ta raqam — har biri ustun balandligining 5 %i; ikkinchi aylanadagi `d` ga to'xtaydi
                transform: `translateY(${inView ? -(d + 10) * 5 : 0}%)`,
                transitionDelay: `${order * 90}ms`,
              }}
            >
              {/* ikki aylana — katta raqamlar ham "aylanib" kelsin */}
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n} className="block h-[1em]">
                  {n % 10}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
