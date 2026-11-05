import { useTranslation } from 'react-i18next';
import { CalendarCheck, PhoneCall, Users, type LucideIcon } from 'lucide-react';
import { HOME_STATS, type StatIcon } from '@/data/home';
import { CountUp } from '@/components/ui/CountUp';
import { Reveal } from '@/components/ui/Reveal';

const ICONS: Record<StatIcon, { Icon: LucideIcon; tint: string }> = {
  users: { Icon: Users, tint: 'from-brand-500 to-brand-700' },
  services: { Icon: CalendarCheck, tint: 'from-emerald-500 to-emerald-700' },
  calls: { Icon: PhoneCall, tint: 'from-orange-400 to-orange-600' },
};

/** "Faoliyat ko'rsatkichlari" — yillik va oylik raqamlar */
export function StatsPanel() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4">
      {HOME_STATS.map((stat, i) => {
        const { Icon, tint } = ICONS[stat.icon];
        return (
          <Reveal key={stat.label} delay={i * 80} className="card relative flex-1 overflow-hidden p-5">
            <div className="flex items-start gap-4">
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${tint}`}>
                <Icon className="size-6" />
              </span>
              <p className="text-sm leading-snug font-semibold text-ink/85">{t(stat.label)}</p>
            </div>
            <div className="mt-4 grid grid-cols-2 divide-x divide-line">
              <div className="pr-4">
                <CountUp end={stat.value} className="font-display text-2xl font-extrabold text-ink" />
                <p className="mt-1 text-xs text-muted">{t(stat.yearPeriod)}</p>
              </div>
              <div className="pl-4">
                <CountUp end={stat.monthly} className="font-display text-2xl font-extrabold text-brand-600 dark:text-brand-400" />
                <p className="mt-1 text-xs text-muted">{t(stat.monthlyPeriod)}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
