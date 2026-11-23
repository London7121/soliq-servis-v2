import { useTranslation } from 'react-i18next';
import { CalendarCheck, PhoneCall, Users, type LucideIcon } from 'lucide-react';
import { HOME_STATS, type StatIcon } from '@/data/home';
import { CountUp } from '@/components/ui/CountUp';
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
                  <CountUp end={stat.value} className="block font-display text-[1.9rem] leading-none font-semibold tabular-nums" />
                  <p className="mt-2 text-xs text-white/50">{t(stat.yearPeriod)}</p>
                </div>
                <div className="border-l border-white/10 pl-4">
                  <CountUp end={stat.monthly} className="block font-display text-[1.9rem] leading-none font-semibold text-firuza-300 tabular-nums" />
                  <p className="mt-2 text-xs text-white/50">{t(stat.monthlyPeriod)}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
