import { Fragment, useDeferredValue, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, FileSearch, Landmark, Scale, ScrollText, Search, X, type LucideIcon } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { LEGAL_DOCUMENTS } from '@/data/documents';
import { normalize } from '@/lib/search-index';

/**
 * "Me'yoriy hujjatlar" — huquqiy kutubxona:
 *  - hujjat turi (Farmon / Prezident qarori / Vazirlar Mahkamasi qarori) bo'yicha filtr, har birida soni;
 *  - yillar bo'yicha vaqt chizig'i (eng yangisi tepada);
 *  - qidiruvda topilgan so'zlar tilla rangda ajratiladi.
 * Turi, yili va raqami `category` matnidan avtomatik ajratib olinadi — data/documents.ts ga faqat matn yoziladi.
 */
type DocKind = 'pf' | 'pq' | 'vm';

const KINDS: { key: DocKind; Icon: LucideIcon }[] = [
  { key: 'pf', Icon: Landmark },
  { key: 'pq', Icon: ScrollText },
  { key: 'vm', Icon: Scale },
];

interface Doc {
  id: string;
  kind: DocKind;
  year: number | null;
  date: string | null;
  number: string | null;
  category: string;
  name: string;
  url: string;
}

function parse(category: string): Pick<Doc, 'kind' | 'year' | 'date' | 'number'> {
  const kind: DocKind = /Vazirlar Mahkamasi/i.test(category) ? 'vm' : /Farmon/i.test(category) ? 'pf' : 'pq';
  const date = category.match(/\b(\d{2}\.\d{2}\.(\d{4}))\b/);
  const yearOnly = category.match(/\b(20\d{2}|19\d{2})-yil/);
  const number = category.match(/\b((?:PF|PQ)-\d+|\d+)-son/);
  return {
    kind,
    year: date ? Number(date[2]) : yearOnly ? Number(yearOnly[1]) : null,
    date: date ? date[1] : null,
    number: number ? number[1] : null,
  };
}

const DOCS: Doc[] = LEGAL_DOCUMENTS.flatMap((d, i) =>
  d.files.map((f, j) => ({ id: `${i}-${j}`, category: d.category, name: f.name, url: f.url, ...parse(d.category) })),
).sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

/** Qidiruv so'zlarini matnda <mark> bilan ajratish (apostrof va katta-kichik harfga qaramay) */
function Highlight({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>;
  // normalize() apostroflar va bo'shliqlarni olib tashlaydi — asl matndagi o'rinni topish uchun belgima-belgi xarita
  const map: number[] = [];
  let acc = '';
  for (let i = 0; i < text.length; i++) {
    const n = text[i] === ' ' ? ' ' : normalize(text[i]);
    for (let k = 0; k < n.length; k++) map.push(i);
    acc += n;
  }
  const marks = new Array(text.length).fill(false);
  for (const w of words) {
    let from = 0;
    for (let at = acc.indexOf(w, from); at !== -1; at = acc.indexOf(w, from)) {
      for (let k = at; k < at + w.length; k++) marks[map[k]] = true;
      from = at + w.length;
    }
  }
  const parts: { text: string; mark: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const last = parts[parts.length - 1];
    if (last && last.mark === marks[i]) last.text += text[i];
    else parts.push({ text: text[i], mark: marks[i] });
  }
  return (
    <>
      {parts.map((p, i) => (p.mark ? <mark key={i} className="doc-mark">{p.text}</mark> : <Fragment key={i}>{p.text}</Fragment>))}
    </>
  );
}

export default function DocumentsPage() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<DocKind | 'all'>('all');
  const deferred = useDeferredValue(query);
  const words = useMemo(() => normalize(deferred).split(' ').filter((w) => w.length > 1), [deferred]);

  const counts = useMemo(() => {
    const c: Record<DocKind, number> = { pf: 0, pq: 0, vm: 0 };
    DOCS.forEach((d) => c[d.kind]++);
    return c;
  }, []);

  const docs = DOCS.filter(
    (d) => (kind === 'all' || d.kind === kind) && words.every((w) => normalize(`${d.name} ${d.category}`).includes(w)),
  );

  return (
    <>
      <PageHero
        title={t('NAV.DOCUMENTS')}
        subtitle={t('UI.DOCS_SUBTITLE')}
        eyebrow="lex.uz"
        icon={Scale}
        breadcrumbs={[{ label: t('NAV.DOCUMENTS') }]}
        footer={
          <div className="flex flex-wrap gap-3">
            {KINDS.map(({ key, Icon }) => (
              <span key={key} className="glass inline-flex items-center gap-3 rounded-xl px-4 py-3">
                <Icon className="size-5 text-tilla-300" />
                <span className="font-display text-2xl leading-none font-semibold tabular-nums">{counts[key]}</span>
                <span className="text-sm text-white/70">{t(`DOCS.KIND_${key.toUpperCase()}`)}</span>
              </span>
            ))}
          </div>
        }
      />

      <section className="container-page mt-10 grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* ── Filtrlar ── */}
        <aside className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start">
          <label className="relative block">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-tilla-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('UI.DOC_SEARCH')}
              aria-label={t('UI.DOC_SEARCH')}
              className="h-12 w-full rounded-xl border border-line bg-surface pr-10 pl-11 text-sm text-ink transition outline-none placeholder:text-muted focus:border-tilla-400 focus:ring-4 focus:ring-tilla-400/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('UI.CLOSE')}
                className="absolute top-1/2 right-3 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink"
              >
                <X className="size-4" />
              </button>
            )}
          </label>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {(['all', ...KINDS.map((k) => k.key)] as const).map((k) => {
              const active = kind === k;
              const Icon = k === 'all' ? FileSearch : KINDS.find((x) => x.key === k)!.Icon;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKind(k)}
                  aria-pressed={active}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                    active
                      ? 'border-brand-900 bg-brand-900 text-white shadow-[0_12px_26px_-14px_rgba(17,28,55,0.7)] dark:border-brand-700 dark:bg-brand-700'
                      : 'border-line bg-surface text-ink/80 hover:border-tilla-300'
                  }`}
                >
                  <Icon className={`size-4 ${active ? 'text-tilla-300' : 'text-tilla-500'}`} />
                  <span className="flex-1 whitespace-nowrap">{t(k === 'all' ? 'DOCS.ALL' : `DOCS.KIND_${k.toUpperCase()}`)}</span>
                  <span className={`text-xs tabular-nums ${active ? 'text-white/70' : 'text-muted'}`}>{k === 'all' ? DOCS.length : counts[k]}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ── Vaqt chizig'i ── */}
        <div className="min-w-0">
          <p className="mb-5 text-sm text-muted" aria-live="polite">
            {t('DOCS.FOUND', { count: docs.length })}
          </p>

          {docs.length === 0 && (
            <div className="grid place-items-center rounded-2xl border border-dashed border-line py-16 text-center text-muted">
              <FileSearch className="mb-3 size-10 text-tilla-400" />
              {t('SEARCH.EMPTY', { query: query.trim() })}
            </div>
          )}

          <ol className="relative space-y-4 border-l border-dashed border-tilla-300/70 pl-6 md:pl-10">
            {docs.map((doc, i) => {
              const showYear = doc.year !== null && doc.year !== docs[i - 1]?.year;
              const KindIcon = KINDS.find((k) => k.key === doc.kind)!.Icon;
              return (
                <li key={doc.id} className="relative">
                  {showYear && (
                    <span className="absolute top-0 -left-6 -translate-x-1/2 md:-left-10">
                      <span className="grid size-3 place-items-center rounded-full bg-tilla-400 ring-4 ring-page" />
                    </span>
                  )}
                  {showYear && <p className="mb-3 -mt-1.5 font-display text-2xl font-semibold text-tilla-600 dark:text-tilla-300">{doc.year}</p>}
                  <Reveal delay={Math.min(i, 6) * 40}>
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t('UI.OPEN_NEW_TAB')}
                      className="doc-card group relative flex gap-5 overflow-hidden rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-0.5 hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)] md:p-6"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-900 text-tilla-200 transition group-hover:rotate-[-6deg] dark:bg-brand-700">
                        <KindIcon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full bg-tilla-400/15 px-2.5 py-0.5 font-semibold text-tilla-700 dark:text-tilla-300">
                            {t(`DOCS.KIND_${doc.kind.toUpperCase()}`)}
                          </span>
                          {doc.number && <span className="font-semibold text-ink/70 tabular-nums">№ {doc.number}</span>}
                          {doc.date && <span className="text-muted tabular-nums">{doc.date}</span>}
                        </span>
                        <span className="mt-2 block font-display text-lg leading-snug font-semibold text-ink">
                          <Highlight text={doc.name} words={words} />
                        </span>
                        <span className="mt-1.5 block text-sm text-muted">
                          <Highlight text={doc.category} words={words} />
                        </span>
                      </span>
                      <span className="hidden shrink-0 flex-col items-end justify-between sm:flex">
                        <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-muted">lex.uz</span>
                        <span className="grid size-9 place-items-center rounded-full border border-line text-muted transition group-hover:border-brand-900 group-hover:bg-brand-900 group-hover:text-tilla-300">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </span>
                    </a>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
