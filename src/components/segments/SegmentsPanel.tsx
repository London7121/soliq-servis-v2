import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, ChevronDown, RefreshCw } from 'lucide-react';
import { SEGMENTS, type Segment, type SegmentGroup } from '@/data/segments';

/**
 * Segmentlar: Jismoniy shaxs / Yuridik shaxs / YaTT.
 * Kartochka bosilganda pastda o'sha segment bo'limlari ochiladi;
 * bo'lim tanlanganda my.soliq.uz xizmatlariga havolalar ko'rinadi.
 */
export function SegmentsPanel({ initial = null }: { initial?: number | null }) {
  const { t } = useTranslation();
  const [active, setActive] = useState<number | null>(initial);

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {SEGMENTS.map((segment, i) => {
          const isActive = active === i;
          return (
            <button
              key={segment.title}
              type="button"
              onClick={() => setActive(isActive ? null : i)}
              aria-expanded={isActive}
              className={`group relative flex items-center gap-4 overflow-hidden rounded-xl border p-5 text-left shadow-[0_22px_44px_-28px_rgba(17,28,55,0.45)] transition duration-300 ${
                isActive
                  ? 'border-brand-900 bg-brand-900 text-white dark:border-brand-700 dark:bg-brand-800'
                  : 'border-line bg-surface hover:border-brand-300 dark:hover:border-brand-600'
              }`}
            >
              {/* tepadagi tilla chiziq: hover va faol holatda */}
              <span
                aria-hidden
                className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-tilla-400 transition-transform duration-300 ${
                  isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
              <span
                className={`grid size-16 shrink-0 place-items-center rounded-lg transition ${
                  isActive ? 'bg-white/10' : 'bg-surface-2'
                }`}
              >
                <img src={segment.icon} alt="" className="size-11 object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="mb-0.5 block font-display text-lg font-semibold">{t(segment.title)}</span>
                {segment.links.map((link) => (
                  <span key={link.text} className={`block text-sm ${isActive ? 'text-white/70' : 'text-muted'}`}>
                    {t(link.text)}
                  </span>
                ))}
              </span>
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full border transition duration-300 ${
                  isActive ? 'rotate-180 border-tilla-300/60 text-tilla-200' : 'border-line text-muted group-hover:border-tilla-400 group-hover:text-tilla-600'
                }`}
              >
                <ChevronDown className="size-4" />
              </span>
            </button>
          );
        })}
      </div>

      {active !== null && SEGMENTS[active] && <SegmentDetails key={active} segment={SEGMENTS[active]} />}
    </div>
  );
}

function GroupIcon({ group }: { group: SegmentGroup }) {
  if (group.icon === 'sync') return <RefreshCw className="size-5 text-brand-700 dark:text-brand-300" />;
  return <img src={group.icon} alt="" className="size-6 object-contain" />;
}

function SegmentDetails({ segment }: { segment: Segment }) {
  const { t } = useTranslation();
  const [openGroup, setOpenGroup] = useState(0);
  const group = segment.dropdown[openGroup];

  const linkProps = (g: SegmentGroup) =>
    g.blank ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <div className="card mt-4 animate-fade-up overflow-hidden shadow-[var(--shadow-card-hover)]">
      {/* Desktop: chapda bo'limlar, o'ngda havolalar */}
      <div className="hidden md:grid md:grid-cols-[300px_1fr]">
        <div className="border-r border-line bg-surface-2/60 py-3">
          {segment.dropdown.map((g, i) => (
            <button
              key={g.text}
              type="button"
              onClick={() => setOpenGroup(i)}
              className={`flex w-full items-center gap-3 border-l-[3px] px-4 py-3 text-left text-sm font-medium transition ${
                openGroup === i
                  ? 'border-tilla-400 bg-surface text-brand-800 dark:text-brand-200'
                  : 'border-transparent text-ink/75 hover:bg-surface/60'
              }`}
            >
              <GroupIcon group={g} />
              {t(g.text)}
            </button>
          ))}
        </div>
        {group && (
          <div className="grid content-start gap-1 p-5 lg:grid-cols-2">
            {group.children.map((link) => (
              <a
                key={link.text}
                href={link.url}
                {...linkProps(group)}
                className="group flex items-start justify-between gap-3 rounded-lg border-b border-line/70 px-4 py-3.5 text-sm text-ink/85 transition hover:bg-surface-2 hover:text-brand-800 dark:hover:text-brand-200"
              >
                {t(link.text)}
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-tilla-500 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Mobil: accordion */}
      <div className="divide-y divide-line md:hidden">
        {segment.dropdown.map((g, i) => (
          <div key={g.text}>
            <button
              type="button"
              onClick={() => setOpenGroup(openGroup === i ? -1 : i)}
              className="flex w-full items-center gap-3 px-4 py-4 text-left text-sm font-semibold"
            >
              <GroupIcon group={g} />
              <span className="flex-1">{t(g.text)}</span>
              <ChevronDown className={`size-4 transition ${openGroup === i ? 'rotate-180' : ''}`} />
            </button>
            {openGroup === i && (
              <div className="space-y-1 px-4 pb-4">
                {g.children.map((link) => (
                  <a
                    key={link.text}
                    href={link.url}
                    {...linkProps(g)}
                    className="block rounded-md border-l-2 border-tilla-400/60 bg-surface-2/60 px-3 py-2.5 text-sm text-ink/85"
                  >
                    {t(link.text)}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
