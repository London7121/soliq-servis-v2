import { Download, ExternalLink, FileText } from 'lucide-react';
import type { DocFile } from '@/data/open-data-docs';

/** Hujjatlar kartochkalari: `mode="download"` — yuklab olish, `"view"` — yangi oynada ko'rish */
export function DocFileGrid({ docs, mode }: { docs: DocFile[]; mode: 'download' | 'view' }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {docs.map((doc) => (
        <a
          key={doc.id}
          href={doc.link}
          {...(mode === 'download' ? { download: doc.fileName ?? '' } : { target: '_blank', rel: 'noopener noreferrer' })}
          className="card card-hover group flex flex-col p-5"
        >
          <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
            <FileText className="size-6" />
          </span>
          <h3 className="mb-4 flex-1 leading-snug font-semibold">{doc.label}</h3>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
            {mode === 'download' ? <Download className="size-4" /> : <ExternalLink className="size-4" />}
            {mode === 'download' ? 'Yuklab olish' : 'Ko‘rish'}
          </span>
        </a>
      ))}
    </div>
  );
}
