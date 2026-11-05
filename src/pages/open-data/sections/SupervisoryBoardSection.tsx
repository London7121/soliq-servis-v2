import { User } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

/** Kuzatuv kengashi a'zolari (raqamlar rasmiy ro'yxatdagi tartib raqami) */
const MEMBERS = [
  { id: 1, fullName: 'Narziev Yigitali Shodmonovich', workPlace: 'O‘zbekiston Respublikasi Soliq qo‘mitasi', role: 'Rais maslahatchisi' },
  { id: 3, fullName: 'Qurbanov Ziyodaddin Raximovich', workPlace: 'O‘zbekiston Respublikasi Soliq qo‘mitasi', role: 'boshqarmasi boshlig‘i' },
  { id: 4, fullName: 'Saidbekova Sayyoraxon Xasanbekovna', workPlace: '“Yangi texnalogiyalar ilmiy axborot markazi” AJ', role: 'bo‘lim boshlig‘i-bosh hisobchi' },
];

export default function SupervisoryBoardSection() {
  return (
    <>
      <SectionHeading title="“Soliq-servis” AJning Kuzatuv kengashi a’zolari" subtitle="TARKIBI" />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {MEMBERS.map((m) => (
          <article key={m.id} className="card card-hover p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-full bg-brand-600 font-bold text-white">{m.id}</span>
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10">
                <User className="size-6" />
              </span>
            </div>
            <h3 className="mb-2 text-lg leading-snug font-bold">{m.fullName}</h3>
            <p className="text-sm text-muted">
              {m.workPlace} <span className="font-semibold text-ink/80">({m.role})</span>
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
