import { Vote } from 'lucide-react';
import { ADOPTED_DECISIONS } from '@/data/open-data-docs';
import { SectionHeading } from './SectionHeading';

export default function AdoptedDecisionsSection() {
  return (
    <>
      <SectionHeading title="Aksiyadorlarning umumiy yig‘ilishida qabul qilingan qarorlar bo‘yicha ovoz berish yakunlari" />
      <div className="space-y-5">
        {ADOPTED_DECISIONS.map((group) => (
          <section key={group.id} className="card overflow-hidden">
            <p className="border-b border-line bg-surface-2 px-5 py-3.5 font-semibold">{group.date}</p>
            {group.rows.map((row) => (
              <div key={row.num} className="grid gap-4 p-5 md:grid-cols-[40px_1fr_220px]">
                <span className="font-bold text-muted">{row.num}</span>
                <div className="space-y-2 leading-relaxed text-ink/85">
                  {row.decisionText.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <p className="flex h-fit items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <Vote className="size-4 shrink-0" />
                  {row.votes}
                </p>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
