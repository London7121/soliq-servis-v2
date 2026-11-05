import { ArrowUpRight, Clock, Flag, MapPin, Plane } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { TAXFREE_LOCATIONS } from '@/data/taxfree-locations';

const yandexMapUrl = (lat: number, lng: number) => `https://yandex.com/maps/?whatshere[point]=${lng},${lat}&whatshere[zoom]=16`;

export default function AirportsPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <header className="mb-10 max-w-3xl">
        <span className="text-sm font-bold tracking-wider text-sky-600 uppercase">Tax Free Locations</span>
        <h1 className="mt-2 mb-3 text-3xl font-extrabold md:text-4xl">Airports &amp; Border Posts</h1>
        <p className="text-lg text-muted">
          Our official Tax Free refund counters are available at Uzbekistan’s main international airports and border crossings. All offices
          operate 24/7 for your convenience.
        </p>
      </header>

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
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-brand-600 text-white">
                    {loc.type === 'border' ? <Flag className="size-6" /> : <Plane className="size-6" />}
                  </span>
                  <div>
                    <h3 className="leading-snug font-bold">{loc.name}</h3>
                    <span className="font-mono text-sm font-semibold text-sky-600">{loc.code}</span>
                  </div>
                </div>
                <p className="mb-5 flex flex-1 gap-2 text-sm text-muted">
                  <MapPin className="mt-0.5 size-4 shrink-0" />
                  {loc.locationText}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-surface-2 text-muted'
                    }`}
                  >
                    <Clock className="size-3.5" />
                    {loc.operationalHours}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600">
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
  );
}
