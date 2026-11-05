import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';
import { MapPin, Phone } from 'lucide-react';
import { PersonPhoto } from '@/components/ui/PersonPhoto';
import { SectionHeading } from './SectionHeading';

/**
 * Markaziy apparat. Tartib — rahbariyat tasdiqlagan tartib.
 * Matnlar tarjimada: HQ.{key}.NAME / ROLE / PHONE / ADDRESS. Surat bo'lmasa — bo'sh qoldiriladi.
 */
const PEOPLE: { key: string; img?: string }[] = [
  { key: 'P25' },
  { key: 'P17' },
  { key: 'P8' },
  { key: 'P14' },
  { key: 'P19' },
  { key: 'P6' },
  { key: 'P5', img: 'https://cdn.soliqservis.uz/service/yurist-ideal-rasm/cdeb45e1-004b-445d-83ca-5fa81f84e760.jpg' },
  { key: 'P2', img: 'https://cdn.soliqservis.uz/service/madina/9a652bdf-22c3-4a06-85d9-e682da09c9fa.jpg' },
  { key: 'P9' },
  { key: 'P16' },
  { key: 'P13' },
  { key: 'P21' },
  { key: 'P20' },
  { key: 'P1', img: 'https://cdn.soliqservis.uz/service/akmal/4c442ba4-adb1-41b2-b531-b66ddddd8aab.JPG' },
  { key: 'P4', img: 'https://cdn.soliqservis.uz/service/raxmatilla/bc3627c5-532e-43a5-9672-2435de346f65.JPG' },
  { key: 'P11', img: '/assets/images/viloyat/p15.jpg' },
  { key: 'P22' },
  { key: 'P26' },
  { key: 'P27' },
  { key: 'P7', img: 'https://cdn.soliqservis.uz/service/azamat/e9f3a822-c898-4051-8edc-0fbaf00a5283.JPG' },
  { key: 'P18' },
  { key: 'P15' },
];

export default function HqSection() {
  const { t } = useTranslation();
  const [active, setActive] = useState<(typeof PEOPLE)[number] | null>(null);

  return (
    <>
      <SectionHeading title={t('HQ.TITLE')} />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {PEOPLE.map((person) => (
          <button key={person.key} type="button" onClick={() => setActive(person)} className="card card-hover group overflow-hidden text-left">
            <PersonPhoto src={person.img} name={t(`HQ.${person.key}.NAME`)} className="aspect-[4/3] w-full" />
            <div className="p-5">
              <h3 className="leading-snug font-bold">{t(`HQ.${person.key}.NAME`)}</h3>
              <p className="mt-1 text-sm text-muted">{t(`HQ.${person.key}.ROLE`)}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-brand-600 group-hover:underline">{t('COMMON.DETAILS')}</span>
            </div>
          </button>
        ))}
      </div>

      <Modal open={!!active} onCancel={() => setActive(null)} footer={null} width={760} centered title={active ? t(`HQ.${active.key}.NAME`) : ''}>
        {active && (
          <div className="grid gap-6 pt-2 sm:grid-cols-[240px_1fr]">
            <PersonPhoto src={active.img} name={t(`HQ.${active.key}.NAME`)} className="aspect-[4/5] w-full rounded-2xl" />
            <div className="space-y-4">
              <h4 className="text-lg font-bold">{t(`HQ.${active.key}.ROLE`)}</h4>
              <p className="flex items-center gap-2.5">
                <Phone className="size-4 text-brand-600" />
                {t(`HQ.${active.key}.PHONE`)}
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="size-4 text-brand-600" />
                {t(`HQ.${active.key}.ADDRESS`)}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
