import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Home, type LucideIcon } from 'lucide-react';
import { Eyebrow, Girih, OrnamentRule } from './Ornament';
import { HeroSky, useDayPhase } from '@/components/effects/HeroSky';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Bosh sahifadan keyingi yo'l: [{ label: 'Xizmatlar', to: '/all-services' }] */
  breadcrumbs?: Crumb[];
  /** Sarlavha ustidagi kichik tilla yozuv (bo'lim nomi) */
  eyebrow?: ReactNode;
  /** O'ng tomondagi aylanuvchi girih medalyon ichidagi ikonka */
  icon?: LucideIcon;
  /** O'ng tomondagi blok (berilsa, medalyon o'rniga) */
  aside?: ReactNode;
  /** Sarlavha ostidagi tugmalar */
  actions?: ReactNode;
  /** Pastki qismdagi qo'shimcha kontent (statistika, filtrlar) — hero ichida, chiziq ustida */
  footer?: ReactNode;
  className?: string;
}

/**
 * Ichki sahifalarning yagona sarlavha bloki — "kosmik lojuvard":
 *  - bosh sahifadagidek tirik osmon (Toshkent vaqtiga qarab tong/kun/oqshom/tun), girih va kursor nuri;
 *  - fonda sarlavhaning ulkan konturli "suv belgisi";
 *  - shisha (glass) breadcrumb, so'zma-so'z ko'tariladigan sarlavha;
 *  - o'ngda aylanuvchi girih medalyon ichida sahifa ikonkasi;
 *  - pastda tilla girih friz.
 * Barcha ichki sahifalar shu komponentdan foydalanadi — bir joyda o'zgartirilsa hammasiga tegadi.
 */
export function PageHero({ title, subtitle, breadcrumbs = [], eyebrow, icon: Icon, aside, actions, footer, className = '' }: PageHeroProps) {
  const { t } = useTranslation();
  const { phase } = useDayPhase();
  const words = typeof title === 'string' ? title.split(' ') : null;

  return (
    <section className={`page-hero relative overflow-hidden bg-brand-950 text-white ${className}`}>
      <HeroSky phase={phase} />
      <Girih className="text-white/[0.05]" fade="right" size={88} spotlight />

      {/* sarlavhaning ulkan konturli "suv belgisi" */}
      {typeof title === 'string' && (
        <span aria-hidden className="page-hero__ghost pointer-events-none absolute right-[-2%] bottom-[-0.18em] font-display leading-none font-semibold whitespace-nowrap select-none">
          {title}
        </span>
      )}

      <div className="container-page relative pt-8 pb-14 md:pt-10 md:pb-20">
        <nav aria-label="breadcrumb" className="glass mb-10 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full px-4 py-2 text-[0.8rem] text-white/70">
          <Link to="/" className="flex items-center gap-1.5 transition hover:text-tilla-200">
            <Home className="size-3.5" />
            {t('FOOTER.LINKS.HOME')}
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex min-w-0 items-center gap-1.5">
              <ChevronRight className="size-3 shrink-0 text-tilla-300" />
              {crumb.to ? (
                <Link to={crumb.to} className="transition hover:text-tilla-200">
                  {crumb.label}
                </Link>
              ) : (
                <span className="truncate font-medium text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className={`grid items-center gap-10 ${aside || Icon ? 'lg:grid-cols-[minmax(0,1fr)_auto]' : ''}`}>
          <div className="min-w-0">
            {eyebrow && (
              <Eyebrow tone="light" className="mb-5 animate-fade-up">
                {eyebrow}
              </Eyebrow>
            )}
            <h1 className="max-w-4xl text-[2.2rem] leading-[1.1] font-semibold text-balance md:text-[3rem] lg:text-[3.6rem]">
              {words
                ? words.map((w, i) => (
                    <Fragment key={i}>
                      <span className="page-hero__word inline-block" style={{ animationDelay: `${120 + i * 70}ms` }}>
                        {w}
                      </span>{' '}
                    </Fragment>
                  ))
                : title}
            </h1>
            <span aria-hidden className="page-hero__rule mt-6 block h-[3px] w-28 rounded-full bg-gradient-to-r from-tilla-300 via-tilla-400 to-firuza-400" />
            {subtitle && (
              <div className="mt-6 max-w-3xl animate-fade-up text-base leading-relaxed text-white/70 [animation-delay:300ms] md:text-lg">{subtitle}</div>
            )}
            {actions && <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:380ms]">{actions}</div>}
          </div>

          {aside ? (
            <div className="animate-fade-up [animation-delay:160ms]">{aside}</div>
          ) : (
            Icon && (
              <div aria-hidden className="page-hero__medal relative hidden size-56 animate-fade-up place-items-center [animation-delay:200ms] lg:grid xl:size-64">
                <svg viewBox="0 0 200 200" className="page-hero__medal-ring absolute inset-0 size-full text-tilla-300/60">
                  <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" />
                  <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="0.6" />
                  {Array.from({ length: 12 }, (_, i) => (
                    <path key={i} d="M100 6 106 16 100 26 94 16Z" fill="currentColor" fillOpacity=".55" transform={`rotate(${i * 30} 100 100)`} />
                  ))}
                </svg>
                <svg viewBox="0 0 200 200" className="page-hero__medal-star absolute inset-[14%] size-[72%] text-white/15">
                  <path
                    d="M100 10 125 40 165 35 160 75 190 100 160 125 165 165 125 160 100 190 75 160 35 165 40 125 10 100 40 75 35 35 75 40Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
                <span className="glass relative grid size-28 place-items-center rounded-full text-tilla-200 xl:size-32">
                  <Icon className="size-12 xl:size-14" strokeWidth={1.4} />
                </span>
              </div>
            )
          )}
        </div>

        {footer && <div className="mt-10 animate-fade-up [animation-delay:420ms]">{footer}</div>}
      </div>

      {/* pastki tilla girih friz */}
      <div aria-hidden className="relative h-3">
        <Girih className="text-tilla-300/50" fade="none" size={12} glow={0} />
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tilla-300/80 to-transparent" />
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
