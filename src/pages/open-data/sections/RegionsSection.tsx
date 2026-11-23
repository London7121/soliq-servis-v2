import { useTranslation } from 'react-i18next';
import { Briefcase, CalendarDays, Moon } from 'lucide-react';
import { PatternPanel } from '@/components/ui/Ornament';
import { PeopleDirectory, type Person } from '../components/PeopleDirectory';

/** Hududiy bo'linmalar rahbarlari. Matnlar: REGIONS.{key}.NAME / ROLE / PHONE / ADDRESS */
const REGIONS: { key: string; img?: string }[] = [
  { key: 'P1', img: '/assets/images/viloyat/davron.jpg' },
  { key: 'P3' },
  { key: 'P4', img: '/assets/images/viloyat/p3.jpg' },
  { key: 'P6', img: '/assets/images/viloyat/p6.jpg' },
  { key: 'P7', img: '/assets/images/viloyat/p7.webp' },
  { key: 'P8', img: 'https://cdn.soliqservis.uz/service/murod/2e23252e-f4f8-4742-b9e3-9e253637b38e.jpg' },
  { key: 'P9', img: '/assets/images/viloyat/p9.webp' },
  { key: 'P10', img: '/assets/images/viloyat/p10.jpg' },
  { key: 'P11', img: '/assets/images/viloyat/p11.jpg' },
  { key: 'P12', img: '/assets/images/viloyat/p12.jpg' },
  { key: 'P13' },
  { key: 'P14', img: '/assets/images/viloyat/p14.jpg' },
  { key: 'P15', img: 'https://cdn.soliqservis.uz/service/jahon-mirzo/b9e7cddf-0d67-4903-8e5f-8254db108f38.jpg' },
  { key: 'P16' },
];

const SCHEDULE = [
  { Icon: CalendarDays, title: 'REGIONS.SCHEDULE_WORKDAYS', value: 'REGIONS.SCHEDULE_WORKDAYS_VALUE' },
  { Icon: Briefcase, title: 'REGIONS.SCHEDULE_LUNCH', value: 'REGIONS.SCHEDULE_LUNCH_VALUE' },
  { Icon: Moon, title: 'REGIONS.SCHEDULE_WEEKEND', value: 'REGIONS.SCHEDULE_WEEKEND_VALUE' },
];

export default function RegionsSection() {
  const { t } = useTranslation();
  const people: Person[] = REGIONS.map((r) => ({
    key: r.key,
    img: r.img,
    name: t(`REGIONS.${r.key}.NAME`),
    role: t(`REGIONS.${r.key}.ROLE`),
    phone: t(`REGIONS.${r.key}.PHONE`),
    address: t(`REGIONS.${r.key}.ADDRESS`),
  }));

  const schedule = (
    <dl className="grid gap-3 sm:grid-cols-3">
      {SCHEDULE.map(({ Icon, title, value }) => (
        <div key={title} className="flex gap-3">
          <Icon className="mt-0.5 size-4 shrink-0 text-tilla-500" />
          <div className="text-sm">
            <dt className="text-muted">{t(title)}</dt>
            <dd className="font-semibold">{t(value)}</dd>
          </div>
        </div>
      ))}
    </dl>
  );

  return (
    <>
      {/* Barcha hududlar uchun umumiy ish tartibi — bir marta, yuqorida */}
      <PatternPanel tone="paper" accent="left" fade="right" className="mb-8 rounded-xl">
        <div className="p-5 md:p-6">
          <p className="mb-4 font-display text-lg font-semibold">{t('REGIONS.SCHEDULE_TITLE')}</p>
          {schedule}
        </div>
      </PatternPanel>
      <PeopleDirectory people={people} />
    </>
  );
}
