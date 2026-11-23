import { useTranslation } from 'react-i18next';
import { PeopleDirectory, type Person } from '../components/PeopleDirectory';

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
  const people: Person[] = PEOPLE.map((p) => ({
    key: p.key,
    img: p.img,
    name: t(`HQ.${p.key}.NAME`),
    role: t(`HQ.${p.key}.ROLE`),
    phone: t(`HQ.${p.key}.PHONE`),
    address: t(`HQ.${p.key}.ADDRESS`),
  }));
  return <PeopleDirectory people={people} />;
}
