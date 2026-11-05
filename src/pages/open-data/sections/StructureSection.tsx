import { useTranslation } from 'react-i18next';
import { PdfFrame } from '@/components/ui/PdfFrame';
import { SectionHeading } from './SectionHeading';

/** Tashkiliy tuzilma (avgust 2026) */
const STRUCTURE_PDF = 'https://cdn.soliqservis.uz/service/struktura-avgust-2026/15c623ba-2dea-479f-9660-e08001982b0a.pdf';

export default function StructureSection() {
  const { t } = useTranslation();
  return (
    <>
      <SectionHeading title={t('STRUCTURE.TITLE1')} />
      <PdfFrame src={STRUCTURE_PDF} title={t('STRUCTURE.TITLE')} />
    </>
  );
}
