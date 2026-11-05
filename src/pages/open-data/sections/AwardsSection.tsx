import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

/** "Jamiyat faoliyatining predmeti va maqsadlari" (URL tarixiy sabablarga ko'ra /awards) */
const ACTIVITIES = Array.from({ length: 11 }, (_, i) => `PURPOSE.ACTIVITY_${i + 1}`);

export default function AwardsSection() {
  const { t } = useTranslation();
  return (
    <>
      <SectionHeading title={t('PURPOSE.TITLE')} />
      <div className="card space-y-4 p-6 leading-relaxed">
        <p>{t('PURPOSE.INTRO')}</p>
        <p className="font-semibold">{t('PURPOSE.LEAD')}</p>
        <ul className="space-y-3">
          {ACTIVITIES.map((key) => (
            <li key={key} className="flex gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-600" />
              <span className="text-ink/85">{t(key)}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
