import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { usePublicAds } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { isImageUrl, pickLocalized } from '@/lib/localize';
import { SectionTitle } from '@/components/ui/PageHero';

/**
 * "Bizning hamkorlar" — backenddagi reklama bannerlari cheksiz aylanuvchi lentada.
 * Har banner ko'rinishga kirganda Google Analytics'ga `ad_view` hodisasi yuboriladi.
 */
export function PartnersMarquee() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { data = [] } = usePublicAds();
  const trackRef = useRef<HTMLDivElement>(null);

  const ads = data
    .map((ad) => ({ id: ad.id, url: ad.url, image: pickLocalized(ad, 'image', lang) }))
    .filter((ad) => isImageUrl(ad.image));

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !ads.length || typeof gtag !== 'function') return;
    const seen = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = entry.target.getAttribute('data-id');
        if (entry.isIntersecting && id && !seen.has(id)) {
          seen.add(id);
          gtag('event', 'ad_view', { ad_id: id });
        }
      }
    });
    track.querySelectorAll('[data-id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ads.length]);

  if (!ads.length) return null;

  // Lenta uzluksiz bo'lishi uchun ro'yxat ikki marta chiziladi
  const loop = [...ads, ...ads];
  const duration = Math.max(20, ads.length * 5);

  return (
    <section className="container-page mt-10">
      <SectionTitle title={t('ADS.TITLE')} className="!mb-8" />
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div
          ref={trackRef}
          className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]"
          style={{ animationDuration: `${duration}s` }}
        >
          {loop.map((ad, i) => {
            const card = (
              <img
                src={ad.image}
                alt=""
                loading="lazy"
                className="h-28 w-48 object-contain p-4 grayscale-[60%] transition duration-300 group-hover:grayscale-0 sm:h-32 sm:w-56"
              />
            );
            return (
              <div
                key={`${ad.id}-${i}`}
                data-id={i < ads.length ? ad.id : undefined}
                aria-hidden={i >= ads.length}
                className="card group grid shrink-0 place-items-center transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]"
              >
                {ad.url ? (
                  <a href={ad.url} target="_blank" rel="noopener noreferrer" tabIndex={i >= ads.length ? -1 : 0}>
                    {card}
                  </a>
                ) : (
                  card
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
