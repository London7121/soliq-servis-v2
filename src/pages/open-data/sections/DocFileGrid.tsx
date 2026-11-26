import { useTranslation } from 'react-i18next';
import { Download, ExternalLink } from 'lucide-react';
import type { DocFile } from '@/data/open-data-docs';
import { Reveal } from '@/components/ui/Reveal';

/** Fayl turi havoladan: "PDF", "DOCX" ... */
function fileExt(link: string) {
  const match = /\.([a-z0-9]{2,5})(?:$|[?#])/i.exec(link);
  return match?.[1]?.toUpperCase() ?? 'FILE';
}

const EXT_TONE: Record<string, string> = {
  PDF: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/30',
  DOC: 'bg-brand-50 text-brand-700 ring-brand-200 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/30',
  DOCX: 'bg-brand-50 text-brand-700 ring-brand-200 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/30',
  XLSX: 'bg-firuza-50 text-firuza-700 ring-firuza-200 dark:bg-firuza-500/10 dark:text-firuza-300 dark:ring-firuza-500/30',
};

/**
 * Hujjatlar: "qog'oz varaq" ko'rinishidagi kartochkalar — burchagi bukilgan, fayl turi belgisi, tartib raqami.
 * `mode="download"` — yuklab olish, `"view"` — yangi oynada ko'rish.
 */
export function DocFileGrid({ docs, mode }: { docs: DocFile[]; mode: 'download' | 'view' }) {
  const { t } = useTranslation();
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {docs.map((doc, i) => {
        const ext = fileExt(doc.link);
        return (
          <Reveal key={doc.id} delay={Math.min(i, 8) * 40}>
            <a
              href={doc.link}
              data-tilt
              {...(mode === 'download' ? { download: doc.fileName ?? '' } : { target: '_blank', rel: 'noopener noreferrer' })}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface p-5 transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              {/* bukilgan burchak */}
              <span aria-hidden className="absolute top-0 right-0 size-8 bg-gradient-to-bl from-surface-2 from-50% to-line to-50% transition group-hover:from-tilla-100 dark:group-hover:from-tilla-500/20" />
              <span className="mb-4 flex items-center gap-3">
                <span className={`rounded px-2 py-1 font-mono text-[0.7rem] font-bold tracking-wider ring-1 ${EXT_TONE[ext] ?? 'bg-surface-2 text-muted ring-line'}`}>{ext}</span>
                <span className="font-display text-sm text-tilla-500 tabular-nums">№ {String(i + 1).padStart(2, '0')}</span>
              </span>
              <h3 className="mb-5 flex-1 leading-snug font-medium">{doc.label}</h3>
              <span className="inline-flex items-center gap-1.5 border-t border-line pt-3 text-sm font-semibold text-brand-700 dark:text-brand-300">
                {mode === 'download' ? <Download className="size-4" /> : <ExternalLink className="size-4" />}
                {mode === 'download' ? t('UI.DOWNLOAD') : t('UI.VIEW')}
              </span>
            </a>
          </Reveal>
        );
      })}
    </div>
  );
}
