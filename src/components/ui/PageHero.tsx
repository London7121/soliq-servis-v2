import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Home } from 'lucide-react';
import { Eyebrow, Girih, OrnamentRule } from './Ornament';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Bosh sahifadan keyingi yo'l: [{ label: 'Xizmatlar', to: '/all-services' }] */
  breadcrumbs?: Crumb[];
  /** O'ng tomondagi rasm/illyustratsiya yoki tugmalar */
  aside?: ReactNode;
  /** Sarlavha ostidagi tugmalar */
  actions?: ReactNode;
  className?: string;
}

/**
 * Ichki sahifalarning yagona sarlavha bloki: breadcrumb, sarlavha, tavsif.
 * Barcha sahifalar bir xil ko'rinishda bo'lishi uchun shu komponentdan foydalaning.
 */
export function PageHero({ title, subtitle, breadcrumbs = [], aside, actions, className = '' }: PageHeroProps) {
  const { t } = useTranslation();

  return (
    <section className={`relative overflow-hidden border-b border-line bg-surface ${className}`}>
      <Girih className="text-brand-900/[0.07] dark:text-white/[0.05]" fade="right" spotlight />
      {/* chap tomonda vertikal tilla chiziq */}
      <div aria-hidden className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-tilla-300 via-tilla-400 to-transparent" />

      <div className="container-page relative py-10 md:py-16">
        <nav aria-label="breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[0.8rem] text-muted">
          <Link to="/" className="flex items-center gap-1.5 transition hover:text-brand-700 dark:hover:text-brand-300">
            <Home className="size-3.5" />
            {t('FOOTER.LINKS.HOME')}
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight className="size-3 text-tilla-500" />
              {crumb.to ? (
                <Link to={crumb.to} className="transition hover:text-brand-700 dark:hover:text-brand-300">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-ink/80">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className={`grid items-center gap-10 ${aside ? 'lg:grid-cols-[1.2fr_1fr]' : ''}`}>
          <div className="animate-fade-up">
            <h1 className="max-w-4xl text-[2rem] leading-[1.15] font-semibold text-balance text-ink md:text-[2.6rem] lg:text-[3rem]">
              {title}
            </h1>
            <OrnamentRule className="mt-5" />
            {subtitle && <div className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">{subtitle}</div>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside && <div className="animate-fade-up [animation-delay:120ms]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** Bo'lim sarlavhasi */
export function SectionTitle({
  title,
  subtitle,
  action,
  eyebrow,
  className = '',
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  /** Sarlavha ustidagi kichik tilla yozuv */
  eyebrow?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-10 flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div>
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h2 className="text-[1.75rem] leading-tight font-semibold text-ink md:text-[2.25rem]">{title}</h2>
        {subtitle ? <p className="mt-3 max-w-2xl text-muted">{subtitle}</p> : <OrnamentRule className="mt-4" />}
      </div>
      {action}
    </div>
  );
}
