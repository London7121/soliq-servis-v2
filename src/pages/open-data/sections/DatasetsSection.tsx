import { useTranslation } from 'react-i18next';
import { Clock, Download } from 'lucide-react';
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
  const available = ITEMS.filter((i) => i.href).length;
  return (
    <>
      <SectionHeading title={t('OPEN_DATA.DATASETS')} subtitle={`${available} / ${ITEMS.length} ${t('OPEN_DATA.AVAILABLE').toLowerCase()}`} />
      <ol className="overflow-hidden rounded-xl border border-line bg-surface">
        {ITEMS.map((item, i) => (
          <li key={item.key} className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-b-0">
            <span className="w-8 shrink-0 font-display text-lg text-tilla-500 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <span className={`flex-1 leading-snug ${item.href ? 'font-medium' : 'text-muted'}`}>{t(`DATASETS.ITEMS.${item.key}`)}</span>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                download
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                <Download className="size-4 text-tilla-200" />
                <span className="hidden sm:inline">{t('COMMON.DOWNLOAD')}</span>
              </a>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold text-muted">
                <Clock className="size-3.5" />
                {t('OPEN_DATA.SOON')}
              </span>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
