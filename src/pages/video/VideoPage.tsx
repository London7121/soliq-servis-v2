import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/ui/PageHero';
import { VideoGallery } from '@/components/media/VideoGallery';
import { VIDEOS } from '@/data/videos';

export default function VideoPage() {
  const { t } = useTranslation();
  return (
    <>
      <PageHero title={t('VIDEO.TITLE')} breadcrumbs={[{ label: t('VIDEO.TITLE') }]} />
      <section className="container-page mt-8">
        <VideoGallery videos={VIDEOS} />
      </section>
    </>
  );
}
