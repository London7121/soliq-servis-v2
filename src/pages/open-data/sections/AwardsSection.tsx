import { useTranslation } from 'react-i18next';
import { PatternPanel } from '@/components/ui/Ornament';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from './SectionHeading';

/** "Jamiyat faoliyatining predmeti va maqsadlari" (URL tarixiy sabablarga ko'ra /awards) */
const ACTIVITIES = Array.from({ length: 11 }, (_, i) => `PURPOSE.ACTIVITY_${i + 1}`);

export default function AwardsSection() {
  const { t } = useTranslation();
  return (
    <>
      <PatternPanel tone="paper" accent="left" fade="right" className="mb-10 rounded-xl">
        <div className="space-y-3 p-6 leading-relaxed md:p-8">
          <p className="font-display text-xl leading-snug font-semibold">{t('PURPOSE.INTRO')}</p>
          <p className="text-ink/80">{t('PURPOSE.LEAD')}</p>
        </div>
      </PatternPanel>

      <SectionHeading title={t('OPEN_DATA.ACTIVITY')} />
      <ol className="grid gap-x-10 md:grid-cols-2">
        {ACTIVITIES.map((key, i) => (
          <Reveal as="li" key={key} delay={Math.min(i, 8) * 40} className="flex gap-5 border-b border-line py-5">
            <span className="font-display text-3xl leading-none font-semibold text-tilla-400 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <span className="leading-relaxed text-ink/85">{t(key)}</span>
          </Reveal>
        ))}
      </ol>
    </>
  );
}
