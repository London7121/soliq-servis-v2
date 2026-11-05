import type { ReactNode } from 'react';
import { Building2, FileText } from 'lucide-react';

/**
 * Bitta hujjat (PDF) bilan tanishtiruvchi bo'lim: sarlavha, izoh va "PDF'ni ko'rish" tugmasi.
 * (Ustav, emissiya risolasi va boshqalar)
 */
export function DocumentSection({ title, text, url, buttonLabel }: { title: string; text?: ReactNode; url: string; buttonLabel: string }) {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-4 bg-gradient-to-r from-brand-700 to-brand-900 p-6 text-white">
        <Building2 className="size-10 shrink-0" />
        <h1 className="text-xl font-extrabold md:text-2xl">{title}</h1>
      </div>
      <div className="space-y-5 p-6">
        {text && <div className="leading-relaxed text-ink/85">{text}</div>}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-600 px-5 py-3 font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white dark:text-brand-300"
        >
          <FileText className="size-5" />
          {buttonLabel}
        </a>
      </div>
    </div>
  );
}
