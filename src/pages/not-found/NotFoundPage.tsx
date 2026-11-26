import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Home, RotateCcw, Search, Sparkles } from 'lucide-react';
import { Eyebrow, Girih, OrnamentRule } from '@/components/ui/Ornament';
import { HOME_SERVICES } from '@/data/home';
import { useSearchStore } from '@/stores/search.store';

/**
 * 404 — "Sahifa topilmadi". O'ng tomonda girih jumboq: "404" yozilgan naqsh 9 bo'lakka bo'lingan,
 * bo'laklar aylantirib qo'yilgan; bo'lak bosilsa 90° buriladi. Hammasi joyiga tushsa — "Barakalla!".
 * Markaziy bo'lak aylantirilmaydi (u simmetrik — aylansa ham farqi bilinmaydi).
 */
const TILE = 100;
const CENTER = 4;

function scramble(): number[] {
  // Kamida 5 ta bo'lak buralgan bo'lsin, markaziy — doim joyida
  for (;;) {
    const r = Array.from({ length: 9 }, (_, i) => (i === CENTER ? 0 : Math.floor(Math.random() * 4)));
    if (r.filter(Boolean).length >= 5) return r;
  }
}

/** Jumboq rasmi (300×300): lojuvard fon, girih panjara, katta xotam yulduzi va "404" */
function Art() {
  const lattice = [];
  for (let i = 0; i <= 300; i += 50) {
    lattice.push(<path key={`h${i}`} d={`M0 ${i}H300M${i} 0V300`} />);
  }
  return (
    <>
      <rect width="300" height="300" fill="#111c37" />
      <g fill="none" stroke="#ffffff" strokeOpacity=".08" strokeWidth="1">
        {lattice}
        <path d="M0 0 300 300M300 0 0 300M150 0 300 150 150 300 0 150Z" />
      </g>
      <g fill="none" stroke="#dfb95e" strokeLinejoin="round">
        <rect x="65" y="65" width="170" height="170" strokeWidth="3" />
        <path d="M150 30 270 150 150 270 30 150Z" strokeWidth="3" />
        <circle cx="150" cy="150" r="58" strokeWidth="2" strokeOpacity=".7" />
        <path d="M150 0V30M150 270V300M0 150H30M270 150H300" strokeWidth="2" />
        <path d="M65 65 20 20M235 65 280 20M65 235 20 280M235 235 280 280" strokeWidth="2" strokeOpacity=".8" />
        <path d="M20 8 32 20 20 32 8 20Z M280 8 292 20 280 32 268 20Z M20 268 32 280 20 292 8 280Z M280 268 292 280 280 292 268 280Z" fill="#dfb95e" fillOpacity=".25" strokeWidth="1.5" />
      </g>
      <text x="150" y="182" textAnchor="middle" fontFamily="Literata, Georgia, serif" fontSize="92" fontWeight="600" fill="#f5e9c8" letterSpacing="-2">
        404
      </text>
    </>
  );
}

export default function NotFoundPage() {
  const { t } = useTranslation();
  const openSearch = useSearchStore((s) => s.setOpen);
  const [rot, setRot] = useState(scramble);
  const [moves, setMoves] = useState(0);

  // Mavjud bo'lmagan manzil qidiruv tizimlarida indekslanmasin
  useEffect(() => {
    const meta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const before = meta?.content;
    if (meta) meta.content = 'noindex, nofollow';
    document.title = `404 — ${t('UI.NOT_FOUND')}`;
    return () => {
      if (meta && before) meta.content = before;
    };
  }, [t]);
  const solved = useMemo(() => rot.every((r) => r % 4 === 0), [rot]);

  const turn = (i: number) => {
    if (solved || i === CENTER) return;
    setRot((r) => r.map((v, k) => (k === i ? v + 1 : v)));
    setMoves((m) => m + 1);
  };
  const restart = () => {
    setRot(scramble());
    setMoves(0);
  };

  return (
    <section className="relative overflow-hidden bg-surface">
      <Girih className="text-brand-900/[0.06] dark:text-white/[0.04]" fade="left" spotlight />
      <div className="container-page relative grid items-center gap-12 py-14 lg:grid-cols-[1fr_minmax(0,440px)] lg:py-20">
        <div className="animate-fade-up">
          <Eyebrow className="mb-4">{t('NOT_FOUND.EYEBROW')}</Eyebrow>
          <h1 className="text-[2.2rem] leading-tight font-semibold md:text-[3rem]">{t('UI.NOT_FOUND')}</h1>
          <OrnamentRule className="mt-5" />
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t('NOT_FOUND.TEXT')}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-5 py-3 font-semibold text-white transition hover:bg-brand-700">
              <Home className="size-4 text-tilla-200" />
              {t('UI.HOME')}
            </Link>
            <button
              type="button"
              onClick={() => openSearch(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-semibold transition hover:border-tilla-400"
            >
              <Search className="size-4" />
              {t('SEARCH.TITLE')}
            </button>
          </div>

          <p className="mt-10 mb-3 text-xs font-semibold tracking-[0.16em] text-tilla-600 uppercase dark:text-tilla-300">{t('NOT_FOUND.POPULAR')}</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {HOME_SERVICES.slice(0, 6).map((s) => (
              <li key={s.route}>
                <Link to={s.route} className="group flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium transition hover:border-tilla-300">
                  {t(s.title)}
                  <ArrowRight className="size-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-tilla-500" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Girih jumboq */}
        <div className="animate-fade-up [animation-delay:120ms]">
          <div className={`relative rounded-xl bg-gradient-to-br from-tilla-200 via-tilla-400 to-tilla-300 p-[3px] transition-shadow duration-700 ${solved ? 'shadow-[0_0_60px_-6px_rgba(223,185,94,0.85)]' : 'shadow-[var(--shadow-card-hover)]'}`}>
            <div className="grid grid-cols-3 gap-[2px] overflow-hidden rounded-[10px] bg-brand-950" role="group" aria-label={t('NOT_FOUND.PUZZLE')}>
              {rot.map((r, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => turn(i)}
                  disabled={solved || i === CENTER}
                  aria-label={`${t('NOT_FOUND.TILE')} ${i + 1}`}
                  className="aspect-square overflow-hidden transition-transform duration-300 ease-out enabled:cursor-pointer enabled:hover:brightness-125"
                  style={{ transform: `rotate(${r * 90}deg)` }}
                >
                  <svg viewBox={`${(i % 3) * TILE} ${Math.floor(i / 3) * TILE} ${TILE} ${TILE}`} className="block size-full">
                    <Art />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex min-h-10 items-center justify-between gap-3 text-sm" aria-live="polite">
            {solved ? (
              <p className="inline-flex items-center gap-2 font-display text-base font-semibold text-tilla-700 dark:text-tilla-300">
                <Sparkles className="size-5" />
                {t('NOT_FOUND.SOLVED', { moves })}
              </p>
            ) : (
              <p className="text-muted">{t('NOT_FOUND.HINT')}</p>
            )}
            <button type="button" onClick={restart} className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-700 dark:text-brand-300">
              <RotateCcw className="size-4" />
              {t('NOT_FOUND.RESTART')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
