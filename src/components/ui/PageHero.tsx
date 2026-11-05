import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Home } from 'lucide-react';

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
    <section
      className={`relative overflow-hidden border-b border-line bg-gradient-to-br from-brand-50 via-surface to-sky-50 dark:from-brand-950/60 dark:via-page dark:to-page ${className}`}
    >
      <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 size-72 rounded-full bg-sky-300/15 blur-3xl" />

      <div className="container-page relative py-10 md:py-14">
        <nav aria-label="breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <Link to="/" className="flex items-center gap-1 transition hover:text-brand-600">
            <Home className="size-4" />
            {t('FOOTER.LINKS.HOME')}
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5 opacity-50" />
              {crumb.to ? (
                <Link to={crumb.to} className="transition hover:text-brand-600">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-ink/80">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className={`grid items-center gap-8 ${aside ? 'lg:grid-cols-[1.2fr_1fr]' : ''}`}>
          <div className="animate-fade-up">
            <h1 className="text-3xl leading-tight font-extrabold text-balance text-ink md:text-4xl lg:text-[2.75rem]">
              {title}
            </h1>
            {subtitle && <div className="mt-4 max-w-3xl text-base leading-relaxed text-muted md:text-lg">{subtitle}</div>}
            {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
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
  className = '',
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-8 flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div>
        <h2 className="text-2xl font-extrabold text-ink md:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
