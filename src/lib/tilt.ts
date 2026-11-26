/**
 * 3D kartochkalar: `data-tilt` atributi bor element kursorga qarab biroz qiyshayadi,
 * ustidan oyna yaltirog'idek nur o'tadi (CSS: index.css → [data-tilt]).
 *
 *   <a data-tilt>…</a>            — standart (6°)
 *   <div data-tilt="3">…</div>    — kuchsizroq (gradus)
 *   <a data-tilt="flat">…</a>     — qiyshaymaydi, faqat nur (jadval katakchalari uchun — chiziqlar buzilmasin)
 *
 * Butun sahifa uchun bitta tinglovchi (main.tsx da bir marta o'rnatiladi) — har komponentga hook kerak emas.
 * Faqat sichqoncha bilan (sensorli ekranda emas); "Animatsiyalarni o'chirish" va prefers-reduced-motion da ishlamaydi.
 */
const DEFAULT_MAX_DEG = 6;

export function installTilt() {
  if (typeof window === 'undefined') return;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active: HTMLElement | null = null;
  let frame = 0;

  const reset = (el: HTMLElement) => {
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
    el.style.removeProperty('--glare');
  };

  const disabled = () => !finePointer.matches || reduced.matches || document.documentElement.getAttribute('data-a11y-motion') === 'off';

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || disabled()) return;
      // "Suyuq shisha" yaltirog'i kursorga ergashadi (index.css → .glass::before)
      const glass = (e.target as Element | null)?.closest<HTMLElement>('.glass, .glass-light, .glass-bar');
      if (glass) {
        const g = glass.getBoundingClientRect();
        glass.style.setProperty('--mx', `${(((e.clientX - g.left) / g.width) * 100).toFixed(1)}%`);
        glass.style.setProperty('--my', `${(((e.clientY - g.top) / g.height) * 100).toFixed(1)}%`);
      }
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-tilt]') ?? null;
      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width; // 0…1
        const y = (e.clientY - box.top) / box.height;
        const max = el.dataset.tilt === 'flat' ? 0 : Number(el.dataset.tilt) || DEFAULT_MAX_DEG;
        el.style.setProperty('--ry', `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
        el.style.setProperty('--glare', '1');
      });
    },
    { passive: true },
  );

  // pointerleave ko'tarilmaydi — capture bilan ushlaymiz, faqat faol kartochkadan chiqilganda tiklaymiz
  document.addEventListener(
    'pointerleave',
    (e) => {
      if (active && e.target === active) {
        cancelAnimationFrame(frame);
        reset(active);
        active = null;
      }
    },
    true,
  );
  window.addEventListener('blur', () => active && reset(active));
}
