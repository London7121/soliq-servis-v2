import { Girih } from '@/components/ui/Ornament';
import { Reveal } from '@/components/ui/Reveal';
import { Monogram } from '../components/bits';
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
      <SectionHeading title="“Soliq-servis” AJning Kuzatuv kengashi a’zolari" subtitle="Tarkibi" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {MEMBERS.map((m, i) => (
          <Reveal key={m.id} delay={i * 70} className="relative overflow-hidden rounded-xl border border-line bg-surface p-6 transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]">
            <Girih className="text-brand-900/[0.05] dark:text-white/[0.04]" fade="radial" size={64} />
            <div className="relative mb-6 flex items-start justify-between">
              <Monogram name={m.fullName} large />
              <span className="font-display text-3xl text-tilla-400 tabular-nums">{String(m.id).padStart(2, '0')}</span>
            </div>
            <h3 className="relative font-display text-lg leading-snug font-semibold">{m.fullName}</h3>
            <p className="relative mt-3 text-sm text-ink/80">{m.workPlace}</p>
            <p className="relative mt-1 text-sm font-semibold text-brand-700 dark:text-brand-300">{m.role}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}
