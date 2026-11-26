import { useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { SEGMENTS, type SegmentGroup } from '@/data/segments';
import { Girih } from '@/components/ui/Ornament';

/**
 * "Xizmat navigatori": Jismoniy shaxs / Yuridik shaxs / YaTT — bitta sahna ichida.
 *  - Tepada uch segment; ular orasida lojuvard "sahna chirog'i" (indikator) silliq siljiydi,
 *    faol segment surati atrofida tilla-firuza halqa aylanadi.
 *  - Pastda chapda bo'limlar (raqamlangan, nechta xizmat borligi bilan), o'ngda xizmatlar
 *    kartochkalari ketma-ket "to'kilib" chiqadi; segment almashganda sahna bo'ylab tilla nur o'tadi.
 * Doim ochiq (bo'sh joy qolmaydi); `initial` — segment sahifalarida qaysi biri tanlangan bo'lishi.
 */
export function SegmentsPanel({ initial = null }: { initial?: number | null }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(initial ?? 0);
  const [groupIndex, setGroupIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const segment = SEGMENTS[active];
  const group = segment.dropdown[groupIndex] ?? segment.dropdown[0];

  const select = (i: number) => {
    if (i === active) return;
    setActive(i);
    setGroupIndex(0);
  };

  // Klaviatura: ← → bilan segmentlar orasida yurish (WAI-ARIA tabs)
  const onTabKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + SEGMENTS.length) % SEGMENTS.length;
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="seg-stage relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_44px_90px_-44px_rgba(17,28,55,0.6)]">
      {/* ── Segmentlar ── */}
      <div
        role="tablist"
        aria-label={t('HOME.HERO.WHO')}
        onKeyDown={onTabKey}
        className="relative grid border-b border-line md:grid-cols-3"
      >
        {/* Sahna chirog'i: faol segment ostida siljiydi (mobilda vertikal, kompyuterda gorizontal) */}
        <span
          aria-hidden
          className="seg-spot absolute top-0 left-0 h-1/3 w-full overflow-hidden bg-brand-900 md:h-full md:w-1/3 dark:bg-brand-800"
          style={{ ['--i' as string]: active }}
        >
          <Girih className="text-white/[0.07]" fade="radial" size={56} />
          <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-firuza-400" />
          <span className="absolute -bottom-16 left-1/2 size-40 -translate-x-1/2 rounded-full bg-tilla-400/25 blur-3xl" />
        </span>

        {SEGMENTS.map((s, i) => {
          const isActive = i === active;
          const total = s.dropdown.reduce((n, g) => n + g.children.length, 0);
          return (
            <button
              key={s.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`seg-tab-${i}`}
              aria-selected={isActive}
              aria-controls="seg-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(i)}
              className={`group relative flex items-center gap-4 px-5 py-5 text-left transition-colors duration-500 md:px-6 md:py-6 ${
                isActive ? 'text-white' : 'text-ink hover:bg-surface-2/70'
              } ${i > 0 ? 'border-t border-line md:border-t-0 md:border-l' : ''}`}
            >
              <span
                className={`seg-ring relative grid size-16 shrink-0 place-items-center rounded-full p-[3px] ${isActive ? 'is-active' : ''}`}
              >
                <span className="grid size-full place-items-center overflow-hidden rounded-full bg-white">
                  <img src={s.icon} alt="" className="size-12 object-contain transition duration-500 group-hover:scale-110" />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg leading-tight font-semibold md:text-xl">{t(s.title)}</span>
                <span className={`mt-1 block text-sm transition-colors duration-500 ${isActive ? 'text-white/65' : 'text-muted'}`}>
                  {t('HOME.SEG.STATS', { services: total, groups: s.dropdown.length })}
                </span>
              </span>
              <span
                aria-hidden
                className={`font-display text-4xl font-medium tabular-nums transition-colors duration-500 ${
                  isActive ? 'text-tilla-300' : 'text-ink/10 group-hover:text-tilla-400/60'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Bo'limlar va xizmatlar ── */}
      <div
        id="seg-panel"
        role="tabpanel"
        aria-labelledby={`seg-tab-${active}`}
        className="relative grid md:grid-cols-[minmax(250px,310px)_1fr]"
      >
        {/* segment almashganda sahna bo'ylab o'tadigan tilla nur */}
        <span key={`sweep-${active}`} aria-hidden className="seg-sweep pointer-events-none absolute inset-0 z-10" />

        {/* Bo'limlar: kompyuterda ustun, mobilda gorizontal lenta */}
        <div className="min-w-0 border-line bg-surface-2/70 md:border-r">
          <div className="flex gap-2 overflow-x-auto p-3 md:flex-col md:gap-1 md:overflow-visible md:p-4">
            {segment.dropdown.map((g, i) => {
              const isOpen = g === group;
              return (
                <button
                  key={`${active}-${g.text}`}
                  type="button"
                  onClick={(e) => {
                    setGroupIndex(i);
                    // mobil lentada tanlangan bo'lim ko'rinib tursin
                    e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
                  }}
                  aria-pressed={isOpen}
                  className={`group relative flex shrink-0 animate-fade-up items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium whitespace-nowrap transition md:whitespace-normal ${
                    isOpen
                      ? 'bg-surface text-brand-800 shadow-[0_10px_24px_-16px_rgba(17,28,55,0.55)] dark:text-brand-100'
                      : 'text-ink/75 hover:bg-surface/70 hover:text-ink'
                  }`}
                  style={{ animationDelay: `${i * 45}ms` }}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-2 left-0 w-[3px] rounded-full bg-tilla-400 transition-transform duration-300 ${isOpen ? 'scale-y-100' : 'scale-y-0'}`}
                  />
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-surface ring-1 ring-line transition group-hover:ring-tilla-300">
                    <GroupIcon group={g} />
                  </span>
                  <span className="flex-1">{t(g.text)}</span>
                  <span
                    className={`grid min-w-6 place-items-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition ${
                      isOpen ? 'bg-tilla-400 text-brand-950' : 'bg-line/70 text-muted'
                    }`}
                  >
                    {g.children.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Xizmatlar */}
        <div className="relative min-w-0 overflow-hidden p-5 md:p-7">
          <Girih className="text-brand-900/[0.04] dark:text-white/[0.03]" fade="right" size={72} spotlight />
          <div key={`${active}-${group.text}`} className="relative">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="animate-fade-up">
                <p className="text-xs font-semibold tracking-[0.16em] text-tilla-600 uppercase dark:text-tilla-300">{t(segment.title)}</p>
                <h3 className="mt-1 font-display text-2xl leading-tight font-semibold md:text-[1.75rem]">{t(group.text)}</h3>
              </div>
              <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-tilla-300/60 bg-tilla-50 px-3.5 py-1.5 text-sm font-semibold text-tilla-700 dark:border-tilla-400/30 dark:bg-tilla-400/10 dark:text-tilla-200">
                <span className="size-1.5 rounded-full bg-tilla-500" />
                {t('HOME.SEG.COUNT', { count: group.children.length })}
              </span>
            </div>

            <div className="grid gap-2.5 lg:grid-cols-2">
              {group.children.map((link, i) => (
                <a
                  key={link.text}
                  href={link.url}
                  {...linkProps(group)}
                  className="seg-link group relative flex animate-fade-up items-center gap-4 overflow-hidden rounded-xl border border-line bg-surface px-4 py-3.5 text-sm text-ink/85 transition duration-300 hover:-translate-y-0.5 hover:border-tilla-300 hover:text-ink hover:shadow-[var(--shadow-card-hover)]"
                  style={{ animationDelay: `${80 + i * 50}ms` }}
                >
                  <span className="font-display text-base font-medium text-tilla-500 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="relative flex-1 leading-snug">{t(link.text)}</span>
                  <span className="relative grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition duration-300 group-hover:-rotate-45 group-hover:border-brand-900 group-hover:bg-brand-900 group-hover:text-tilla-300">
                    <ArrowRight className="size-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const linkProps = (g: SegmentGroup) => (g.blank ? { target: '_blank', rel: 'noopener noreferrer' } : {});

function GroupIcon({ group }: { group: SegmentGroup }) {
  if (group.icon === 'sync') return <RefreshCw className="size-4.5 text-brand-700 dark:text-brand-300" />;
  return <img src={group.icon} alt="" className="size-5 object-contain" />;
}
