import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';

/**
 * PDF'ni brauzerning o'zida ko'rsatadi (qo'shimcha kutubxonasiz).
 * Mobil brauzerlar PDF'ni iframe'da ko'rsata olmasligi mumkin — shuning uchun "yangi oynada ochish" havolasi ham bor.
 */
export function PdfFrame({ src, title, height = '85vh' }: { src: string; title: string; height?: string }) {
  const { t } = useTranslation();
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-4 py-3">
        <span className="truncate text-sm font-semibold">{title}</span>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
        >
          <ExternalLink className="size-4" />
          {t('UI.OPEN_NEW_TAB')}
        </a>
      </div>
      <iframe title={title} src={`${src}#view=FitH`} className="w-full border-0 bg-surface-2" style={{ height }} />
    </div>
  );
}
