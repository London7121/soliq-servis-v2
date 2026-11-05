import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal, Tag } from 'antd';
import { BookOpen, Briefcase, CalendarDays, MapPin, Moon, Phone, Users } from 'lucide-react';
import { PersonPhoto } from '@/components/ui/PersonPhoto';

/**
 * Rahbariyat. Matnlar tarjimada: `{key}.PROFILE.*` va tarjimai hol `{key}.BIO.T{n}.Y/T`.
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

  return (
    <div className="space-y-5">
      {LEADERS.map((leader, i) => (
        <article key={leader.key} className="card grid overflow-hidden sm:grid-cols-[220px_1fr]">
          <PersonPhoto src={leader.image} name={t(`${leader.key}.PROFILE.NAME`)} className="aspect-[4/5] w-full sm:h-full" />
          <div className="p-6">
            <h2 className="mb-2 text-xl font-extrabold">{t(`${leader.key}.PROFILE.NAME`)}</h2>
            <Tag color="blue" className="!mb-4 !rounded-full !px-3 !py-0.5 !whitespace-normal">
              {t(`${leader.key}.PROFILE.POSITION`)}
            </Tag>
            <div className="mb-4 space-y-2 text-sm">
              <p className="flex items-center gap-2.5">
                <Phone className="size-4 text-brand-600" />
                {t(`${leader.key}.PROFILE.PHONE`)}
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="size-4 text-brand-600" />
                {t(`${leader.key}.PROFILE.ADDRESS`)}
              </p>
            </div>

            {/* Ish tartibi faqat birinchi rahbar kartochkasida */}
            {i === 0 && (
              <div className="mb-5 grid gap-2 rounded-2xl bg-surface-2 p-4 text-sm sm:grid-cols-2">
                {SCHEDULE.map(({ Icon, label, value }) => (
                  <p key={label} className="flex gap-2">
                    <Icon className="mt-0.5 size-4 shrink-0 text-muted" />
                    <span>
                      <span className="text-muted">{t(label)}:</span> <b>{t(value)}</b>
                    </span>
                  </p>
                ))}
              </div>
            )}

            <Button type="primary" icon={<BookOpen className="size-4" />} disabled={!leader.hasBio} onClick={() => setActive(leader)}>
              {t(`${leader.key}.PROFILE.BIO`)}
            </Button>
          </div>
        </article>
      ))}

      <Modal open={!!active} onCancel={() => setActive(null)} footer={null} width={900} centered>
        {active && (
          <div className="max-h-[75vh] overflow-y-auto pr-2">
            <h2 className="mb-2 text-2xl font-extrabold">{t(`${active.key}.PROFILE.NAME`)}</h2>
            <Tag color="blue" className="!mb-6 !rounded-full !whitespace-normal">
              {t(`${active.key}.PROFILE.POSITION`)}
            </Tag>
            <ol className="relative space-y-5 border-l-2 border-brand-200 pl-6 dark:border-brand-800">
              {Array.from({ length: active.timelineCount }, (_, n) => n + 1).map((n) => (
                <li key={n} className="relative">
                  <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-brand-600 ring-4 ring-surface" />
                  <span className="text-sm font-bold text-brand-700 dark:text-brand-300">{t(`${active.key}.BIO.T${n}.Y`)}</span>
                  <p className="text-ink/85">{t(`${active.key}.BIO.T${n}.T`)}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </Modal>
    </div>
  );
}
