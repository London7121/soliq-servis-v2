import { useDeferredValue, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Empty, Input } from 'antd';
import { ExternalLink, FileText, Search } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { LEGAL_DOCUMENTS } from '@/data/documents';

export default function DocumentsPage() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const documents = deferredQuery
    ? LEGAL_DOCUMENTS.filter((d) =>
        [d.category, ...d.files.map((f) => f.name)].some((text) => text.toLowerCase().includes(deferredQuery)),
      )
    : LEGAL_DOCUMENTS;

  return (
    <>
      <PageHero
        title={t('NAV.DOCUMENTS')}
        subtitle="Ushbu bo‘limda siz “Soliq-servis” AJ faoliyati bilan bog‘liq hujjatlarni topishingiz mumkin"
        breadcrumbs={[{ label: t('NAV.DOCUMENTS') }]}
      />

      <section className="container-page mt-10 max-w-5xl">
        <Input
          size="large"
          allowClear
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          prefix={<Search className="mr-1 size-4 text-muted" />}
          placeholder="Hujjat nomi yoki raqami bo‘yicha qidirish"
          className="!mb-6"
        />

        {documents.length === 0 && <Empty className="py-10" />}

        <div className="space-y-4">
          {documents.map((doc, i) => (
            <Reveal key={doc.category + i} delay={Math.min(i, 6) * 40} className="card p-5 md:p-6">
              <p className="mb-3 text-xs font-semibold tracking-wide text-brand-600 uppercase dark:text-brand-400">{doc.category}</p>
              <div className="space-y-2">
                {doc.files.map((file) => (
                  <a
                    key={file.url}
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Yangi oynada ochish"
                    className="group flex items-start gap-4 rounded-xl border border-line p-4 transition hover:border-brand-300 hover:bg-brand-50/50 dark:hover:border-brand-700 dark:hover:bg-brand-500/5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/10">
                      <FileText className="size-5" />
                    </span>
                    <span className="flex-1 font-semibold leading-snug text-ink">{file.name}</span>
                    <ExternalLink className="mt-1 size-4 shrink-0 text-muted transition group-hover:text-brand-600" />
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
