import type { ReactNode } from 'react';
import { Building2, FileText } from 'lucide-react';
import { PatternPanel } from '@/components/ui/Ornament';

/**
 * Bitta hujjat (PDF) bilan tanishtiruvchi bo'lim: sarlavha, izoh va "PDF'ni ko'rish" tugmasi.
 * (Ustav, emissiya risolasi va boshqalar)
 */
export function DocumentSection({ title, text, url, buttonLabel }: { title: string; text?: ReactNode; url: string; buttonLabel: string }) {
  return (
    <div className="card overflow-hidden">
      <PatternPanel tone="brand" accent="top" fade="right">
        <div className="flex items-center gap-4 p-6">
          <Building2 className="size-10 shrink-0 text-tilla-300" />
          <h1 className="text-xl font-semibold md:text-2xl">{title}</h1>
        </div>
      </PatternPanel>
      <div className="space-y-5 p-6">
        {text && <div className="leading-relaxed text-ink/85">{text}</div>}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-5 py-3 font-semibold text-white transition hover:bg-brand-700 [&>svg]:text-tilla-300"
        >
          <FileText className="size-5" />
          {buttonLabel}
        </a>
      </div>
    </div>
  );
}
