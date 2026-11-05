import { INTERNAL_DOCS } from '@/data/open-data-docs';
import { DocFileGrid } from './DocFileGrid';
import { SectionHeading } from './SectionHeading';

export default function InternalDocsSection() {
  return (
    <>
      <SectionHeading
        title="Korporativ boshqaruv masalalari bo‘yicha jamiyatning ichki hujjatlari"
        subtitle="“Soliq-servis” AJ faoliyatini tartibga soluvchi nizomlar"
      />
      <DocFileGrid docs={INTERNAL_DOCS} mode="view" />
    </>
  );
}
