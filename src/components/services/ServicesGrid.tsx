import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Headphones } from 'lucide-react';
import { HOME_SERVICES } from '@/data/home';
import { Reveal } from '@/components/ui/Reveal';
import { Girih } from '@/components/ui/Ornament';

/**
 * "Xizmatlar" (bosh sahifa va barcha xizmatlar sahifasi).
 * Kartochkalar umumiy chiziqli to'rda — katalog/reestr ko'rinishi; hover'da katak lojuvardga to'ladi.
 * Chegara: konteynerda tepa+chap, har katakda o'ng+past — ustunlar soni qanday bo'lmasin to'r yopiq qoladi.
 */
export function ServicesGrid({ columns = 4 }: { columns?: 3 | 4 }) {
  const { t } = useTranslation();

  return (
    <div
      className={`grid overflow-hidden rounded-xl border-t border-l border-line bg-surface sm:grid-cols-2 ${
        columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
      }`}
    >
      {HOME_SERVICES.map((service, i) => (
        <Reveal key={service.route} delay={i * 50} className="border-r border-b border-line">
          <Link
            to={service.route}
            data-tilt="flat"
            className="group relative flex h-full flex-col p-6 sm:min-h-[15rem] transition-colors duration-300 hover:bg-brand-900 dark:hover:bg-brand-800"
          >
            <Girih className="text-white/[0.09] opacity-0 transition duration-500 group-hover:opacity-100" fade="radial" size={64} />
            <span className="relative mb-2 flex items-start justify-between sm:mb-8">
              <span className="grid size-14 place-items-center rounded-lg bg-brand-900 transition duration-300 group-hover:bg-white/10 dark:bg-brand-700">
                {service.icon === 'headphones' ? (
                  <Headphones className="size-7 text-white" />
                ) : (
                  <img src={service.icon} alt="" className="size-8 object-contain" />
                )}
              </span>
              <span className="font-display text-2xl font-medium text-tilla-400 tabular-nums transition group-hover:text-tilla-300">
                {String(i + 1).padStart(2, '0')}
              </span>
            </span>

            <h3 className="relative flex-1 font-display text-[1.1rem] leading-snug font-semibold text-ink transition group-hover:text-white">
              {t(service.title)}
            </h3>

            <span className="relative mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:text-tilla-200 dark:text-brand-300">
              {t('COMMON.DETAILS')}
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
