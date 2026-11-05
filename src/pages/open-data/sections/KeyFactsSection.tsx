import { KEY_FACTS, KEY_FACTS_CARS } from '@/data/open-data-docs';
import { DocFileGrid } from './DocFileGrid';
import { SectionHeading } from './SectionHeading';

export default function KeyFactsSection() {
  return (
    <>
      <SectionHeading title="Jamiyat faoliyatidagi muhim faktlar" subtitle="“Soliq-servis” AJ faoliyatiga oid asosiy va muhim hujjatlar" />
      <DocFileGrid docs={KEY_FACTS} mode="download" />
      <div className="mt-12">
        <SectionHeading title="“Soliq-servis” AJ tasarrufidagi avtomobillar ro‘yxati" />
        <DocFileGrid docs={KEY_FACTS_CARS} mode="download" />
      </div>
    </>
  );
}
