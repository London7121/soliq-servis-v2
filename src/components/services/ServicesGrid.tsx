import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Headphones } from 'lucide-react';
import { HOME_SERVICES } from '@/data/home';
import { Reveal } from '@/components/ui/Reveal';

/** "Xizmatlar" kartochkalari (bosh sahifa va barcha xizmatlar sahifasi) */
export function ServicesGrid({ columns = 4 }: { columns?: 3 | 4 }) {
  const { t } = useTranslation();

  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {HOME_SERVICES.map((service, i) => (
        <Reveal key={service.route} delay={i * 50}>
          <Link
            to={service.route}
            className="card card-hover group flex h-full flex-col p-6"
          >
            <span className="mb-5 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-800 shadow-[0_10px_25px_-6px_rgba(37,99,235,0.55)] ring-4 ring-brand-100 transition group-hover:scale-105 group-hover:rotate-3 dark:ring-brand-500/15">
              {service.icon === 'headphones' ? (
                <Headphones className="size-8 text-white" />
              ) : (
                <img src={service.icon} alt="" className="size-9 object-contain" />
              )}
            </span>
            <h3 className="mb-6 flex-1 font-display text-base leading-snug font-bold text-ink">{t(service.title)}</h3>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
              {t('COMMON.DETAILS')}
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
