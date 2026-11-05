import { useTranslation } from 'react-i18next';
import { Collapse } from 'antd';
import { Briefcase, CalendarDays, MapPin, Moon, Phone } from 'lucide-react';
import { PersonPhoto } from '@/components/ui/PersonPhoto';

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

export default function RegionsSection() {
  const { t } = useTranslation();
  const schedule = [
    { Icon: CalendarDays, title: 'REGIONS.SCHEDULE_WORKDAYS', value: 'REGIONS.SCHEDULE_WORKDAYS_VALUE', tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15' },
    { Icon: Briefcase, title: 'REGIONS.SCHEDULE_LUNCH', value: 'REGIONS.SCHEDULE_LUNCH_VALUE', tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15' },
    { Icon: Moon, title: 'REGIONS.SCHEDULE_WEEKEND', value: 'REGIONS.SCHEDULE_WEEKEND_VALUE', tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15' },
  ];

  return (
    <Collapse
      accordion
      size="large"
      className="card !border-line [&_.ant-collapse-content-box]:!p-0"
      items={REGIONS.map((region) => {
        const name = t(`REGIONS.${region.key}.NAME`);
        return {
          key: region.key,
          label: (
            <span className="flex items-center gap-4">
              <PersonPhoto src={region.img} name={name} className="size-12 shrink-0 rounded-xl [&_span]:!text-base" />
              <span>
                <span className="block font-bold">{name}</span>
                <span className="text-sm text-muted">{t(`REGIONS.${region.key}.ROLE`)}</span>
              </span>
            </span>
          ),
          children: (
            <div className="grid gap-6 p-5 md:grid-cols-[220px_1fr]">
              <PersonPhoto src={region.img} name={name} className="aspect-[4/5] w-full rounded-2xl" />
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold">{name}</h3>
                  <p className="text-muted">{t(`REGIONS.${region.key}.ROLE`)}</p>
                </div>
                <p className="flex gap-2.5">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  <span>
                    <span className="text-muted">{t('CONTACTS.PHONE')}:</span> {t(`REGIONS.${region.key}.PHONE`)}
                  </span>
                </p>
                <p className="flex gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  <span>
                    <span className="text-muted">{t('CONTACTS.ADDRESS')}:</span> {t(`REGIONS.${region.key}.ADDRESS`)}
                  </span>
                </p>
                <div>
                  <p className="mb-2 font-semibold">{t('REGIONS.SCHEDULE_TITLE')}</p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {schedule.map(({ Icon, title, value, tint }) => (
                      <div key={title} className="flex items-center gap-3 rounded-xl bg-surface-2 p-3">
                        <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${tint}`}>
                          <Icon className="size-4" />
                        </span>
                        <span className="text-sm">
                          <span className="block text-muted">{t(title)}</span>
                          <b>{t(value)}</b>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ),
        };
      })}
    />
  );
}
