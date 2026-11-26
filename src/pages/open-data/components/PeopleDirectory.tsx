import { useDeferredValue, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Modal } from 'antd';
import { MapPin, Phone, Search, UserX } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { normalize } from '@/lib/search-index';
import { Portrait } from './Portrait';

export interface Person {
  key: string;
  name: string;
  role: string;
  phone?: string;
  address?: string;
  img?: string;
}

/**
 * Xodimlar katalogi (markaziy apparat, hududiy bo'linmalar): qidiruv, portretlar to'ri, batafsil oyna.
 */
export function PeopleDirectory({ people }: { people: Person[] }) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<Person | null>(null);
  const q = useDeferredValue(normalize(query));
  const words = q.split(' ').filter(Boolean);
  const shown = words.length ? people.filter((p) => words.every((w) => normalize(`${p.name} ${p.role} ${p.address ?? ''}`).includes(w))) : people;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Input
          allowClear
          size="large"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          prefix={<Search className="mr-1 size-4 text-tilla-500" />}
          placeholder={t('OPEN_DATA.SEARCH_PEOPLE')}
          className="!max-w-md"
        />
        <span className="font-display text-sm text-muted tabular-nums">
          {shown.length} / {people.length}
        </span>
      </div>

      {shown.length === 0 ? (
        <div className="card grid place-items-center gap-3 py-16 text-muted">
          <UserX className="size-8" />
          {t('OPEN_DATA.NOTHING_FOUND')}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {shown.map((person, i) => (
            <Reveal key={person.key} delay={Math.min(i, 8) * 40}>
              <button
                type="button"
                onClick={() => setActive(person)}
                data-tilt
                className="group flex h-full w-full flex-col items-center rounded-xl border border-line bg-surface p-5 text-center transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]"
              >
                <Portrait src={person.img} name={person.name} className="mb-4 aspect-[4/5] w-full max-w-[170px] transition duration-500 group-hover:-translate-y-1" />
                <span className="font-display leading-snug font-semibold">{person.name}</span>
                <span className="mt-1.5 line-clamp-3 text-sm text-muted">{person.role}</span>
                {person.phone && (
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-brand-700 dark:text-brand-300">
                    <Phone className="size-3.5 text-tilla-500" />
                    {person.phone}
                  </span>
                )}
              </button>
            </Reveal>
          ))}
        </div>
      )}

      <Modal open={!!active} onCancel={() => setActive(null)} footer={null} width={760} centered>
        {active && (
          <div className="grid gap-7 pt-2 sm:grid-cols-[220px_1fr]">
            <Portrait src={active.img} name={active.name} className="mx-auto aspect-[4/5] w-full max-w-[220px]" />
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl leading-tight font-semibold">{active.name}</h3>
                <p className="mt-2 text-brand-700 dark:text-brand-300">{active.role}</p>
              </div>
              <div className="space-y-2.5 border-t border-line pt-4 text-sm">
                {active.phone && (
                  <a href={`tel:${active.phone.replace(/[^\d+]/g, '')}`} className="flex items-start gap-2.5 font-semibold hover:text-brand-700 dark:hover:text-brand-300">
                    <Phone className="mt-0.5 size-4 shrink-0 text-tilla-500" />
                    {active.phone}
                  </a>
                )}
                {active.address && (
                  <p className="flex items-start gap-2.5 text-ink/80">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-tilla-500" />
                    {active.address}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
