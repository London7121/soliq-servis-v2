import { useTranslation } from 'react-i18next';
import { Download, FileText } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

/**
 * Ochiq ma'lumotlar to'plamlari. `href` yo'q bandlar hali e'lon qilinmagan —
 * ular uchun tugma o'chirilgan holda ko'rsatiladi.
 */
const ITEMS: { key: string; href?: string }[] = [
  { key: 'I1' },
  { key: 'I2' },
  { key: 'I3' },
  { key: 'I4', href: 'https://api.soliq-servis.uz/wp-content/uploads/2024/08/Xaridlar-2023-yil-2.pdf' },
  { key: 'I5' },
  { key: 'I6' },
  { key: 'I7' },
  { key: 'I8', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/isobot_2025_yanvar__-_kopiya-17-if-1.pdf' },
  { key: 'I9', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/ilova-kadr-1.pdf' },
  { key: 'I10', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/Korxonaning_lokal_hujjatlari.pdf' },
  { key: 'I11' },
  { key: 'I12', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/Korxonaning_ichki_hujjatlari.pdf' },
  { key: 'I13', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/3-s-HQ_11.03.2025-y.pdf' },
  ...Array.from({ length: 9 }, (_, i) => ({ key: `I${14 + i}` })),
];

export default function DatasetsSection() {
  const { t } = useTranslation();
  return (
    <>
      <SectionHeading title={t('DATASETS.TITLE')} />
      <div className="grid gap-4 md:grid-cols-2">
        {ITEMS.map((item) => (
          <article key={item.key} className="card flex items-center gap-4 p-5">
            <FileText className="size-6 shrink-0 text-brand-600" />
            <h3 className="flex-1 leading-snug font-semibold">{t(`DATASETS.ITEMS.${item.key}`)}</h3>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                download
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                <Download className="size-4" />
                {t('COMMON.DOWNLOAD')}
              </a>
            ) : (
              <span className="inline-flex shrink-0 cursor-not-allowed items-center gap-1.5 rounded-xl bg-surface-2 px-3.5 py-2 text-sm font-semibold text-muted">
                <Download className="size-4" />
                {t('COMMON.DOWNLOAD')}
              </span>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
