import { ArrowUpRight, Clock, Flag, MapPin, Plane } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { TAXFREE_LOCATIONS } from '@/data/taxfree-locations';
import { EnPageHeader } from './components/EnSections';

const yandexMapUrl = (lat: number, lng: number) => `https://yandex.com/maps/?whatshere[point]=${lng},${lat}&whatshere[zoom]=16`;

export default function AirportsPage() {
  return (
    <>
      <EnPageHeader
        eyebrow="Tax Free locations"
        title="Airports & border posts"
        subtitle="Our official Tax Free refund counters are available at Uzbekistan’s main international airports and border crossings. All offices operate 24/7 for your convenience."
      />
      <section className="container-page py-12 md:py-16">

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TAXFREE_LOCATIONS.map((loc, i) => {
            const active = loc.operationalHours.startsWith('24/7');
            return (
              <Reveal key={loc.code} delay={Math.min(i, 8) * 40}>
                <a
                  href={yandexMapUrl(loc.coordinates.lat, loc.coordinates.lng)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <div className="mb-4 flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-900 text-tilla-200">
                      {loc.type === 'border' ? <Flag className="size-6" /> : <Plane className="size-6" />}
                    </span>
                    <div>
                      <h3 className="font-display leading-snug font-semibold">{loc.name}</h3>
                      <span className="font-mono text-sm font-semibold tracking-wider text-tilla-600 dark:text-tilla-300">{loc.code}</span>
                    </div>
                  </div>
                  <p className="mb-5 flex flex-1 gap-2 text-sm text-muted">
                    <MapPin className="mt-0.5 size-4 shrink-0" />
                    {loc.locationText}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        active ? 'bg-firuza-50 text-firuza-700 dark:bg-firuza-500/15 dark:text-firuza-200' : 'bg-surface-2 text-muted'
                      }`}
                    >
                      <Clock className="size-3.5" />
                      {loc.operationalHours}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300">
                      Open map
                      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
