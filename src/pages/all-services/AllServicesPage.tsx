import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/ui/PageHero';
import { ServicesGrid } from '@/components/services/ServicesGrid';

export default function AllServicesPage() {
  const { t } = useTranslation();
  return (
    <>
      <PageHero title={t('FOOTER.LINKS.SERVICES')} breadcrumbs={[{ label: t('FOOTER.LINKS.SERVICES') }]} />
      <section className="container-page mt-10">
        <ServicesGrid />
      </section>
    </>
  );
}
