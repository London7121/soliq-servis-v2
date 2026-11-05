import { DocumentCards } from '@/components/landing/Blocks';

const DOCS = [
  { title: 'VAT refund procedure', link: 'https://cdn.soliqservis.uz/service/vat-refound/6ed4b1f7-f1e2-43c8-b131-573b6f684ddf.pdf' },
  { title: 'Tax Free in the mobile application', link: 'https://cdn.soliqservis.uz/service/taxfre-app-pdf/74849998-21ed-4f81-b355-6d147cc2e4f0.pdf' },
  { title: 'Decision on Tax Free', link: '/assets/pdf/taxfree_qaror.pdf' },
];

export default function DocsPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <h1 className="mb-3 text-3xl font-extrabold md:text-4xl">Additional information</h1>
      <p className="mb-8 max-w-3xl text-lg text-muted">
        The documents below provide detailed information about the Tax Free system, applicable procedures, and requirements for tourists.
      </p>
      <DocumentCards docs={DOCS} />
    </section>
  );
}
