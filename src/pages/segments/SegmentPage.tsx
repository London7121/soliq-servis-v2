import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/ui/PageHero';
import { SegmentsPanel } from '@/components/segments/SegmentsPanel';
import { SEGMENTS } from '@/data/segments';

/**
 * Segment sahifasi (/individuals, /legal-entities, /entrepreneurs):
 * tegishli segment bo'limlari ochiq holda ko'rsatiladi.
 */
export function SegmentPage({ segmentTitle }: { segmentTitle: string }) {
  const { t } = useTranslation();
  const index = Math.max(
    0,
    SEGMENTS.findIndex((s) => s.title === segmentTitle),
  );

  return (
    <>
      <PageHero title={t(segmentTitle)} breadcrumbs={[{ label: t(segmentTitle) }]} />
      <section className="container-page mt-10">
        <SegmentsPanel initial={index} />
      </section>
    </>
  );
}
