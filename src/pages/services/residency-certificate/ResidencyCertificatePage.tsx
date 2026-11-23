import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/ui/PageHero';
import { DocumentCards, PosterVideo, Section, StepsGallery } from '@/components/landing/Blocks';

const STEPS = [
  { img: '/assets/images/residency/rec1.png', text: 'RESCERT.STEPS.S1' },
  { img: '/assets/images/residency/rec2.png', text: 'RESCERT.STEPS.S2' },
  { img: '/assets/images/residency/rec3.png', text: 'RESCERT.STEPS.S3' },
  { img: '/assets/images/residency/rec4.png', text: 'RESCERT.STEPS.S4' },
  { text: 'RESCERT.STEPS.S5' },
];

const DOCS = [
  { title: 'RESCERT.DOCS.GUIDE_MAIN', link: '/assets/pdf/rezidentlik_pasport_tasdiqlangan.pdf' },
  { title: 'RESCERT.DOCS.GUIDE_1', link: '/assets/pdf/rezidentlik_pasport_tasdiqlangan.pdf' },
  { title: 'RESCERT.DOCS.GUIDE_2', link: "/assets/pdf/резидентлик_yo'riqnomasi.docx" },
];

const VIDEO = {
  url: 'https://cdn.soliqservis.uz/service/videos/44c16132-5c23-4752-a948-454d031fbc48.mp4',
  poster: '/assets/images/residency/poster.jpg',
};

export default function ResidencyCertificatePage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        title={t('RESCERT.TITLE')}
        subtitle={t('RESCERT.GUIDE.DESCRIPTION')}
        breadcrumbs={[{ label: t('FOOTER.LINKS.SERVICES'), to: '/all-services' }, { label: t('RESCERT.TITLE') }]}
      />

      <Section>
        <StepsGallery steps={STEPS} />
      </Section>

      <Section>
        <div className="mx-auto max-w-5xl">
          <PosterVideo src={VIDEO.url} poster={VIDEO.poster} title={t('RESCERT.TITLE')} />
        </div>
      </Section>

      <Section title={t('TAXFREE.EXTRA_TITLE')} subtitle={t('RESCERT.EXTRA_INFO')}>
        <DocumentCards docs={DOCS} />
      </Section>
    </>
  );
}
