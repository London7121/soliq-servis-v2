import { Vote } from 'lucide-react';
import { ADOPTED_DECISIONS } from '@/data/open-data-docs';
import { SectionHeading } from './SectionHeading';

export default function AdoptedDecisionsSection() {
  return (
    <>
      <SectionHeading title="Aksiyadorlarning umumiy yig‘ilishida qabul qilingan qarorlar bo‘yicha ovoz berish yakunlari" />
      {/* Vaqt chizig'i: har yig'ilish — sana belgisi, ostida qarorlar */}
      <ol className="relative space-y-10 border-l border-tilla-300 pl-8 dark:border-tilla-500/40">
        {ADOPTED_DECISIONS.map((group) => (
          <li key={group.id} className="relative">
            <span aria-hidden className="absolute top-1 -left-[39px] size-3.5 rotate-45 bg-tilla-400 ring-4 ring-page" />
            <p className="mb-4 inline-flex rounded-full bg-brand-900 px-3.5 py-1 font-display text-sm font-semibold text-tilla-200">{group.date}</p>
            <div className="overflow-hidden rounded-xl border border-line bg-surface">
              {group.rows.map((row) => (
                <div key={row.num} className="grid gap-4 border-b border-line p-5 last:border-b-0 md:grid-cols-[40px_1fr_220px]">
                  <span className="font-display text-xl text-tilla-500 tabular-nums">{row.num}</span>
                  <div className="space-y-2 leading-relaxed text-ink/85">
                    {row.decisionText.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <p className="flex h-fit items-center gap-2 rounded-lg border border-firuza-200 bg-firuza-50 px-3 py-2 text-sm font-semibold text-firuza-700 dark:border-firuza-500/20 dark:bg-firuza-500/10 dark:text-firuza-300">
                    <Vote className="size-4 shrink-0" />
                    {row.votes}
                  </p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
