import { useTranslation } from 'react-i18next';
import { CalendarCheck, PhoneCall, TrendingUp, Users, type LucideIcon } from 'lucide-react';
import { HOME_STATS, type StatIcon } from '@/data/home';
import { Odometer } from '@/components/ui/Odometer';
import { useInView } from '@/hooks/useInView';
import { Reveal } from '@/components/ui/Reveal';
import { Girih } from '@/components/ui/Ornament';

const ICONS: Record<StatIcon, LucideIcon> = {
  users: Users,
  services: CalendarCheck,
  calls: PhoneCall,
};

/** "Faoliyat ko'rsatkichlari" — lojuvard panel, katta serif raqamlar */
export function StatsPanel() {
  const { t } = useTranslation();

  return (
    <div className="relative h-full overflow-hidden rounded-xl bg-brand-950 text-white">
      <Girih className="text-white/[0.05]" fade="radial" size={72} />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-tilla-400 via-tilla-300 to-transparent" />

      <div className="relative divide-y divide-white/10">
        {HOME_STATS.map((stat, i) => {
          const Icon = ICONS[stat.icon];
          return (
            <Reveal key={stat.label} delay={i * 80} className="p-6">
              <div className="mb-4 flex items-start gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-tilla-300" />
                <p className="text-sm leading-snug font-medium text-white/80">{t(stat.label)}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Odometer value={stat.value} className="font-display text-[1.9rem] leading-none font-semibold" />
                  <p className="mt-2 text-xs text-white/50">{t(stat.yearPeriod)}</p>
                </div>
                <div className="border-l border-white/10 pl-4">
                  <Odometer value={stat.monthly} className="font-display text-[1.9rem] leading-none font-semibold text-firuza-300" />
                  <p className="mt-2 text-xs text-white/50">{t(stat.monthlyPeriod)}</p>
                </div>
              </div>
              {stat.growth && stat.value > 0 && <Growth from={stat.value} to={stat.monthly} />}
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

/** O'sish: tilla belgi + ikki qiymat nisbatini ko'rsatuvchi chiziq (ekranga kirganda to'ladi) */
function Growth({ from, to }: { from: number; to: number }) {
  const { t, i18n } = useTranslation();
  const [ref, inView] = useInView<HTMLDivElement>();
  const pct = ((to - from) / from) * 100;
  const label = new Intl.NumberFormat(i18n.language === 'ru' ? 'ru' : 'uz', { maximumFractionDigits: 1, signDisplay: 'always' }).format(pct);
  return (
    <div ref={ref} className="mt-5">
      <div className="mb-2 flex items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-1 rounded-full bg-firuza-400/15 px-2 py-0.5 font-semibold text-firuza-300">
          <TrendingUp className="size-3.5" />
          {label}%
        </span>
        <span className="text-white/50">{t('HOME.STATS.GROWTH')}</span>
      </div>
      <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
        <span
          className={`stat-bar absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-firuza-400/40 to-firuza-300/70 ${inView ? 'is-in' : ''}`}
          style={{ ['--to' as string]: 1, transitionDelay: '0.9s' }}
        />
        <span
          className={`stat-bar absolute inset-y-0 left-0 w-full rounded-full bg-tilla-400 ${inView ? 'is-in' : ''}`}
          style={{ ['--to' as string]: Math.min(1, from / Math.max(from, to)) }}
        />
      </div>
    </div>
  );
}
