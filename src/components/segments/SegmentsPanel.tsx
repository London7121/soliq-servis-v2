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
              className={`group relative flex items-center gap-4 overflow-hidden rounded-[var(--radius-card)] border p-5 text-left transition duration-300 ${
                isActive
                  ? 'border-brand-500 bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-[var(--shadow-card-hover)]'
                  : 'card card-hover'
              }`}
            >
              <span
                className={`grid size-16 shrink-0 place-items-center rounded-2xl transition ${
                  isActive ? 'bg-white/15' : 'bg-brand-50 dark:bg-brand-500/10'
                }`}
              >
                <img src={segment.icon} alt="" className="size-11 object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold">{t(segment.title)}</span>
                {segment.links.map((link) => (
                  <span key={link.text} className={`block text-sm ${isActive ? 'text-white/80' : 'text-muted'}`}>
                    {t(link.text)}
                  </span>
                ))}
              </span>
              <ChevronDown
                className={`size-5 shrink-0 transition duration-300 ${isActive ? 'rotate-180' : 'text-muted group-hover:text-brand-600'}`}
              />
            </button>
          );
        })}
      </div>

      {active !== null && SEGMENTS[active] && <SegmentDetails key={active} segment={SEGMENTS[active]} />}
    </div>
  );
}

function GroupIcon({ group }: { group: SegmentGroup }) {
  if (group.icon === 'sync') return <RefreshCw className="size-5 text-brand-600 dark:text-brand-400" />;
  return <img src={group.icon} alt="" className="size-6 object-contain" />;
}

function SegmentDetails({ segment }: { segment: Segment }) {
  const { t } = useTranslation();
  const [openGroup, setOpenGroup] = useState(0);
  const group = segment.dropdown[openGroup];

  const linkProps = (g: SegmentGroup) =>
    g.blank ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <div className="card mt-4 animate-fade-up overflow-hidden">
      {/* Desktop: chapda bo'limlar, o'ngda havolalar */}
      <div className="hidden md:grid md:grid-cols-[300px_1fr]">
        <div className="border-r border-line bg-surface-2/50 p-3">
          {segment.dropdown.map((g, i) => (
            <button
              key={g.text}
              type="button"
              onClick={() => setOpenGroup(i)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                openGroup === i
                  ? 'bg-surface text-brand-700 shadow-sm dark:text-brand-300'
                  : 'text-ink/75 hover:bg-surface/70'
              }`}
            >
              <GroupIcon group={g} />
              {t(g.text)}
            </button>
          ))}
        </div>
        {group && (
          <div className="grid content-start gap-2 p-5 lg:grid-cols-2">
            {group.children.map((link) => (
              <a
                key={link.text}
                href={link.url}
                {...linkProps(group)}
                className="group flex items-start justify-between gap-3 rounded-xl border border-transparent px-4 py-3 text-sm text-ink/85 transition hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700 dark:hover:border-brand-800 dark:hover:bg-brand-500/5 dark:hover:text-brand-300"
              >
                {t(link.text)}
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 opacity-40 transition group-hover:opacity-100" />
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
                    className="block rounded-lg bg-surface-2/60 px-3 py-2.5 text-sm text-ink/85"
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
