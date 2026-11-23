import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Saytning milliy bezak elementlari. Dizayn tilining asosi shu yerda:
 *  - <Girih />        — fondagi geometrik naqsh (xotam yulduzi panjarasi)
 *  - <OrnamentRule /> — tilla ajratuvchi chiziq, o'rtasida romb
 *  - <Eyebrow />      — sarlavha ustidagi kichik izoh (tilla chiziqcha bilan)
 */

const FADES = {
  none: undefined,
  right: 'linear-gradient(90deg, transparent 0%, #000 55%)',
  left: 'linear-gradient(270deg, transparent 0%, #000 55%)',
  bottom: 'linear-gradient(180deg, #000 0%, transparent 85%)',
  radial: 'radial-gradient(ellipse at 80% 30%, #000 0%, transparent 70%)',
} as const;

/**
 * Girih naqshi — absolute qatlam, ota element `relative overflow-hidden` bo'lishi kerak.
 * Rangi `className` dagi text rangidan: `text-white/10`, `text-brand-900/[0.06]`.
 * `spotlight` — kursor (telefonda — qurilma qiyshayishi) turgan joyda naqsh tilla bo'lib yonadi.
 */
export function Girih({
  className = '',
  fade = 'right',
  size = 88,
  glow = 0.6,
  spotlight = false,
}: {
  className?: string;
  fade?: keyof typeof FADES;
  size?: number;
  /** Tilla nur kuchi (0 — o'chiq). Yorug' fonda kamroq qo'ying */
  glow?: number;
  /** Kursorga ergashuvchi tilla "fonar" (hero bloklar uchun) */
  spotlight?: boolean;
}) {
  const mask = FADES[fade];
  // Har naqsh nuri o'z vaqtida o'tsin — hammasi bir vaqtda "miltillamasin"
  const [delay] = useState(() => `-${(Math.random() * 9).toFixed(2)}s`);
  const patternStyle = { '--girih-size': `${size}px`, '--girih-glow': glow, animationDelay: delay } as CSSProperties;
  return (
    <>
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={mask ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
      >
        <div className="girih" style={patternStyle} />
      </div>
      {spotlight && <GirihSpotlight patternStyle={patternStyle} />}
    </>
  );
}

/**
 * "Fonar": asosiy naqshning tilla nusxasi, faqat kursor atrofidagi doirada ko'rinadi.
 * Naqsh qatlami asosiy bilan bir xil siljiydi (bir xil animatsiya kechikishi) — chiziqlar ustma-ust tushadi;
 * doira esa siljimaydigan ota qatlamning maskasida — aniq kursor ostida turadi.
 */
function GirihSpotlight({ patternStyle }: { patternStyle: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;
    let lastPointer = 0;

    const place = (x: number, y: number, visible: boolean) => {
      layer.style.setProperty('--mx', `${x}px`);
      layer.style.setProperty('--my', `${y}px`);
      layer.style.opacity = visible ? '1' : '0';
    };
    const onMove = (e: PointerEvent) => {
      const box = host.getBoundingClientRect();
      lastPointer = performance.now();
      place(e.clientX - box.left, e.clientY - box.top, true);
    };
    const onLeave = () => (layer.style.opacity = '0');
    // Telefon: qurilma qiyshayishiga qarab (iOS ruxsat so'raydi — u yerda shunchaki ishlamaydi)
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null || performance.now() - lastPointer < 3000) return;
      const box = host.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const x = box.width * (0.5 + Math.max(-1, Math.min(1, e.gamma / 35)) * 0.45);
      const y = box.height * (0.5 + Math.max(-1, Math.min(1, (e.beta - 40) / 35)) * 0.45);
      place(x, y, true);
    };

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    window.addEventListener('deviceorientation', onTilt);
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('deviceorientation', onTilt);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="girih-spotlight pointer-events-none absolute inset-0 overflow-hidden text-tilla-300">
      <div className="girih girih--plain" style={patternStyle} />
    </div>
  );
}

/** Tilla ajratuvchi: ─── ◆ ─── (align="start" — chapdan qisqa variant) */
export function OrnamentRule({ align = 'start', className = '' }: { align?: 'start' | 'center'; className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : ''} ${className}`}>
      {align === 'center' && <span className="h-px w-10 bg-gradient-to-r from-transparent to-tilla-400" />}
      <span className="size-1.5 rotate-45 bg-tilla-400" />
      <span className="h-px w-14 bg-tilla-400" />
      <span className="size-1 rotate-45 bg-tilla-400/70" />
      {align === 'center' && <span className="h-px w-10 bg-gradient-to-l from-transparent to-tilla-400" />}
    </div>
  );
}

/** Sarlavha ustidagi kichik yozuv */
export function Eyebrow({ children, className = '', tone = 'default' }: { children: ReactNode; className?: string; tone?: 'default' | 'light' }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase ${
        tone === 'light' ? 'text-tilla-300' : 'text-tilla-600 dark:text-tilla-300'
      } ${className}`}
    >
      <span aria-hidden className="h-px w-6 bg-current" />
      {children}
    </span>
  );
}

const PANEL_TONES = {
  /** eng to'q — hero va katta bannerlar */
  night: 'bg-brand-950 text-white',
  /** lojuvard — CTA, kartochka sarlavhalari */
  brand: 'bg-brand-900 text-white',
  /** yorug' — tilla ohangli qog'oz */
  paper: 'bg-tilla-50 text-ink dark:bg-tilla-500/10',
} as const;

/**
 * Naqshli panel: fon + girih + tilla qirra. Gradientli bloklar o'rniga shu ishlatiladi.
 * `accent`: tilla chiziq qayerda — chapda (banner), tepada (kartochka) yoki yo'q.
 */
export function PatternPanel({
  children,
  tone = 'brand',
  accent = 'left',
  fade = 'left',
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  tone?: keyof typeof PANEL_TONES;
  accent?: 'left' | 'top' | 'none';
  fade?: keyof typeof FADES;
  className?: string;
  as?: 'div' | 'section' | 'header';
}) {
  const patternColor = tone === 'paper' ? 'text-tilla-500/[0.18] dark:text-white/[0.05]' : 'text-white/[0.07]';
  return (
    <Tag className={`relative overflow-hidden ${PANEL_TONES[tone]} ${className}`}>
      <Girih className={patternColor} fade={fade} />
      {accent === 'left' && <div aria-hidden className="absolute top-0 bottom-0 left-0 w-1 bg-tilla-400" />}
      {accent === 'top' && (
        <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-tilla-400 via-tilla-300 to-transparent" />
      )}
      <div className="relative">{children}</div>
    </Tag>
  );
}
