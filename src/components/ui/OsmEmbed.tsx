interface OsmEmbedProps {
  lat: number;
  lng: number;
  /** Xaritaning ko'rinadigan radiusi (gradus) — kichik qiymat = yaqinroq */
  span?: number;
  title: string;
  className?: string;
}

/** OpenStreetMap — bitta marker bilan, kalitsiz va qo'shimcha kutubxonasiz */
export function OsmEmbed({ lat, lng, span = 0.004, title, className = '' }: OsmEmbedProps) {
  const bbox = [lng - span, lat - span / 2, lng + span, lat + span / 2].join(',');
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div className={`overflow-hidden rounded-[var(--radius-card)] border border-line ${className}`}>
      <iframe title={title} src={src} loading="lazy" className="size-full min-h-[380px] border-0 dark:invert-[0.9] dark:hue-rotate-180" />
    </div>
  );
}

export const mapLinks = {
  google: (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  yandex: (query: string) => `https://yandex.uz/maps/?text=${encodeURIComponent(query)}`,
};
