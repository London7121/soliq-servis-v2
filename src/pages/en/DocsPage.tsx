import { DocumentCards } from '@/components/landing/Blocks';
import { EnPageHeader } from './components/EnSections';

const DOCS = [
  { title: 'VAT refund procedure', link: 'https://cdn.soliqservis.uz/service/vat-refound/6ed4b1f7-f1e2-43c8-b131-573b6f684ddf.pdf' },
  { title: 'Tax Free in the mobile application', link: 'https://cdn.soliqservis.uz/service/taxfre-app-pdf/74849998-21ed-4f81-b355-6d147cc2e4f0.pdf' },
  { title: 'Decision on Tax Free', link: '/assets/pdf/taxfree_qaror.pdf' },
];

export default function DocsPage() {
  return (
    <>
      <EnPageHeader
        eyebrow="Documents"
        title="Additional information"
        subtitle="The documents below provide detailed information about the Tax Free system, applicable procedures, and requirements for tourists."
      />
      <section className="container-page py-12 md:py-16">
        <DocumentCards docs={DOCS} />
      </section>
    </>
  );
}
