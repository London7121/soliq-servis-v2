import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Briefcase, CalendarDays, MapPin, Moon, Phone, Users } from 'lucide-react';
import { Eyebrow, Girih } from '@/components/ui/Ornament';
import { Reveal } from '@/components/ui/Reveal';
import { Portrait } from '../components/Portrait';
import { BioModal } from '../components/BioModal';

/**
 * Rahbariyat. Matnlar tarjimada: `{key}.PROFILE.*` va tarjimai hol `{key}.BIO.T{n}.Y/T`.
 * Birinchi rahbar — katta "asosiy" kartochkada, qolganlari portretlar to'rida.
 */
const LEADERS = [
  { key: 'LEADERSHIP', image: '', timelineCount: 17, hasBio: true },
  { key: 'LEADERSHIP1', image: '', timelineCount: 34, hasBio: true },
  { key: 'LEADERSHIP2', image: 'https://cdn.soliqservis.uz/service/abror-zam/94dbd8d7-1fd6-41f4-9c0f-de72f834f1eb.JPG', timelineCount: 16, hasBio: true },
  { key: 'LEADERSHIP3', image: 'https://cdn.soliqservis.uz/service/shuxratstr/026b6d7d-4358-4660-a030-a2a493adc841.jpg', timelineCount: 16, hasBio: false },
];

type Leader = (typeof LEADERS)[number];

const SCHEDULE = [
  { Icon: CalendarDays, label: 'LEADERSHIP.SCHEDULE_WORKDAYS', value: 'LEADERSHIP.SCHEDULE_WORKDAYS_VALUE' },
  { Icon: Briefcase, label: 'LEADERSHIP.SCHEDULE_LUNCH', value: 'LEADERSHIP.SCHEDULE_LUNCH_VALUE' },
  { Icon: Moon, label: 'LEADERSHIP.SCHEDULE_WEEKEND', value: 'LEADERSHIP.SCHEDULE_WEEKEND_VALUE' },
  { Icon: Users, label: 'LEADERSHIP.SCHEDULE_RECEPTION', value: 'LEADERSHIP.SCHEDULE_RECEPTION_VALUE' },
];

export default function LeadershipSection() {
  const { t } = useTranslation();
  const [active, setActive] = useState<Leader | null>(null);
  const [head, ...deputies] = LEADERS;

  return (
    <div className="space-y-10">
      {head && (
        <article className="relative overflow-hidden rounded-xl border border-line bg-surface">
          <Girih className="text-brand-900/[0.05] dark:text-white/[0.04]" fade="left" />
          <div className="relative grid gap-8 p-6 md:grid-cols-[240px_1fr] md:p-8">
            <Portrait src={head.image} name={t(`${head.key}.PROFILE.NAME`)} className="mx-auto aspect-[4/5] w-full max-w-[240px]" />
            <div className="flex flex-col">
              <Eyebrow className="mb-3">{t('OPEN_DATA.FEATURED')}</Eyebrow>
              <h2 className="text-[1.7rem] leading-tight font-semibold md:text-[2.1rem]">{t(`${head.key}.PROFILE.NAME`)}</h2>
              <p className="mt-2 text-lg text-brand-700 dark:text-brand-300">{t(`${head.key}.PROFILE.POSITION`)}</p>
              <Contacts leader={head} className="mt-5" />

              <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-line pt-5 text-sm sm:grid-cols-2">
                {SCHEDULE.map(({ Icon, label, value }) => (
                  <div key={label} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-tilla-500" />
                    <div>
                      <dt className="text-muted">{t(label)}</dt>
                      <dd className="font-semibold">{t(value)}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <BioButton leader={head} onOpen={setActive} className="mt-6 self-start" />
            </div>
          </div>
        </article>
      )}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {deputies.map((leader, i) => (
          <Reveal key={leader.key} delay={i * 70} className="flex flex-col rounded-xl border border-line bg-surface p-6 text-center transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]">
            <Portrait src={leader.image} name={t(`${leader.key}.PROFILE.NAME`)} className="mx-auto mb-5 aspect-[4/5] w-full max-w-[200px]" />
            <h3 className="font-display text-lg leading-snug font-semibold">{t(`${leader.key}.PROFILE.NAME`)}</h3>
            <p className="mt-1 text-sm text-brand-700 dark:text-brand-300">{t(`${leader.key}.PROFILE.POSITION`)}</p>
            <Contacts leader={leader} className="mt-4 flex-1 text-left" />
            <BioButton leader={leader} onOpen={setActive} className="mt-5 self-center" />
          </Reveal>
        ))}
      </div>

      <BioModal person={active} onClose={() => setActive(null)} />
    </div>
  );
}

function Contacts({ leader, className = '' }: { leader: Leader; className?: string }) {
  const { t } = useTranslation();
  const phone = t(`${leader.key}.PROFILE.PHONE`);
  return (
    <div className={`space-y-2 text-sm ${className}`}>
      {phone && (
        <p className="flex items-start gap-2.5">
          <Phone className="mt-0.5 size-4 shrink-0 text-tilla-500" />
          <span>{phone}</span>
        </p>
      )}
      <p className="flex items-start gap-2.5 text-ink/80">
        <MapPin className="mt-0.5 size-4 shrink-0 text-tilla-500" />
        <span>{t(`${leader.key}.PROFILE.ADDRESS`)}</span>
      </p>
    </div>
  );
}

function BioButton({ leader, onOpen, className = '' }: { leader: Leader; onOpen: (l: Leader) => void; className?: string }) {
  const { t } = useTranslation();
  if (!leader.hasBio) return null;
  return (
    <button
      type="button"
      onClick={() => onOpen(leader)}
      className={`inline-flex items-center gap-2 rounded-lg bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 ${className}`}
    >
      <BookOpen className="size-4 text-tilla-200" />
      {t(`${leader.key}.PROFILE.BIO`)}
    </button>
  );
}
