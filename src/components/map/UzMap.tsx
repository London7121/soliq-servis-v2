import { useId, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { UZ_MAP_REGIONS, UZ_MAP_VIEWBOX } from '@/data/uz-map';
import { normalize } from '@/lib/search-index';

/** Hudud nomini solishtirish uchun: apostroflar, katta-kichik harf, "shahri/shahar" farqi yo'qoladi */
export const regionMatchKey = (name: string) => normalize(name).replace(/\bshahri\b/, 'shahar');

export interface UzMapItem {
  /** Hudud kaliti (sahifadagi filtr qiymati) */
  key: string;
  /** Ko'rsatiladigan nom (joriy tilda) */
  label: string;
  count: number;
}

/**
 * O'zbekistonning interaktiv xaritasi (lojuvard fon uchun).
 * Hudud ustiga kelinganda tilla yonadi va maslahat chiqadi; tanlangani tilla girih naqsh bilan to'ladi.
 * Ma'lumoti bo'lmagan hudud bosilmaydi. Klaviatura: Tab bilan o'tish, Enter/Bo'sh joy — tanlash.
 */
export function UzMap({
  items,
  selected,
  onSelect,
  countLabel,
  ariaLabel,
}: {
  items: UzMapItem[];
  selected: string;
  onSelect: (key: string) => void;
  countLabel: string;
  ariaLabel: string;
}) {
  const uid = useId().replace(/:/g, '');
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);
  const byName = new Map(items.map((i) => [regionMatchKey(i.key), i]));
  const hovered = hover ? byName.get(regionMatchKey(UZ_MAP_REGIONS.find((r) => r.id === hover.id)?.name ?? '')) : undefined;

  const onMove = (id: string) => (e: MouseEvent<SVGPathElement>) => {
    const box = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
    setHover({ id, x: e.clientX - box.left, y: e.clientY - box.top });
  };

  return (
    <div className="relative">
      <svg viewBox={UZ_MAP_VIEWBOX} className="h-auto w-full overflow-visible" role="group" aria-label={ariaLabel}>
        <defs>
          {/* Tanlangan hudud: tilla fon ustida girih naqsh */}
          <pattern id={`girih-${uid}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <rect width="22" height="22" fill="#dfb95e" />
            <path d="M11 4.5 17.5 11 11 17.5 4.5 11Z M6.4 6.4h9.2v9.2H6.4Z M0 11h4.5M17.5 11H22M11 0v4.5M11 17.5V22" fill="none" stroke="#977a3a" strokeOpacity=".45" strokeWidth=".8" />
          </pattern>
          <filter id={`glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#dfb95e" floodOpacity=".55" />
          </filter>
        </defs>

        {UZ_MAP_REGIONS.map((region) => {
          const item = byName.get(regionMatchKey(region.name));
          const isSelected = !!item && item.key === selected;
          const isHover = hover?.id === region.id;
          const interactive = !!item;
          return (
            <path
              key={region.id}
              d={region.d}
              role={interactive ? 'button' : undefined}
              tabIndex={interactive ? 0 : -1}
              aria-pressed={interactive ? isSelected : undefined}
              aria-label={item ? `${item.label}: ${item.count} ${countLabel}` : region.name}
              onClick={() => item && onSelect(item.key)}
              onKeyDown={(e: KeyboardEvent<SVGPathElement>) => {
                if (item && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelect(item.key);
                }
              }}
              onMouseMove={onMove(region.id)}
              onMouseLeave={() => setHover(null)}
              fill={isSelected ? `url(#girih-${uid})` : isHover && interactive ? 'rgba(223,185,94,0.45)' : 'rgba(255,255,255,0.09)'}
              stroke={isSelected || isHover ? '#ebd394' : 'rgba(255,255,255,0.35)'}
              strokeWidth={isSelected ? 1.6 : 0.9}
              filter={isSelected || isHover ? `url(#glow-${uid})` : undefined}
              className={`transition-[fill,stroke] duration-200 outline-none focus-visible:stroke-tilla-200 ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
            />
          );
        })}
      </svg>

      {hover && hovered && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-lg border border-white/15 bg-brand-950/95 px-3 py-2 text-center whitespace-nowrap shadow-xl backdrop-blur"
          style={{ left: hover.x, top: hover.y }}
        >
          <p className="font-display text-sm font-semibold text-white">{hovered.label}</p>
          <p className="text-xs text-tilla-200">
            {hovered.count} {countLabel}
          </p>
        </div>
      )}
    </div>
  );
}
