import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Drawer } from 'antd';
import { ArrowRight, CalendarDays, ChevronDown, Menu, Phone, QrCode, Send, X } from 'lucide-react';
import { usePublicServices } from '@/queries/services.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';
import { NavbarClock } from './NavbarClock';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { A11yMenu } from './A11yMenu';
import { SearchButton } from '@/components/search/SearchDialog';
import { useA11yStore, type FontScale } from '@/stores/a11y.store';
import { WeatherToggle } from '@/components/effects/WeatherLayer';

/** Soliq kalendari (PDF) */
const TAX_CALENDAR_URL =
  'https://cdn.soliqservis.uz/service/clndr-noyabr/b4659d36-f34c-4d8d-a0e9-07133fcb3542.pdf';

const NAV_LINKS = [
  { to: '/region-data', label: 'NAV.REGION_DATA' },
  { to: '/video', label: 'VIDEO.TITLE' },
  { to: '/documents', label: 'NAV.DOCUMENTS' },
  { to: '/corruption', label: 'NAV.CORRUPTION' },
  { to: '/news', label: 'NAV.NEWS' },
  { to: '/announcements', label: 'NAV.ANNOUNCEMENTS' },
  { to: '/contacts', label: 'NAV.CONTACTS' },
] as const;

/** Faol sahifa ostida tilla chiziq; hover'da chiziq chapdan "chiziladi" */
/**
 * To'liq menyu qaysi kenglikdan ko'rinadi. Media query'lar px'da, "Maxsus imkoniyatlar"da shrift kattalashsa
 * menyu ham kengayadi — shunda chegara ham suriladi (aks holda menyu ekrandan chiqib ketadi).
 * Tailwind klasslarni matndan topadi — shuning uchun to'liq yozilgan.
 */
const NAV_BREAKPOINT: Record<FontScale, { nav: string; burger: string }> = {
  100: { nav: 'min-[1440px]:flex', burger: 'min-[1440px]:hidden' },
  115: { nav: 'min-[1680px]:flex', burger: 'min-[1680px]:hidden' },
  130: { nav: 'min-[2080px]:flex', burger: 'min-[2080px]:hidden' },
};

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative inline-block whitespace-nowrap px-2.5 py-2 text-[0.9rem] font-medium lowercase transition first-letter:uppercase after:absolute after:inset-x-2.5 after:-bottom-[19px] after:h-[3px] after:origin-left after:bg-tilla-400 after:transition-transform after:duration-300 ${
    isActive
      ? 'text-ink after:scale-x-100'
      : 'text-ink/70 after:scale-x-0 hover:text-brand-700 hover:after:scale-x-100 dark:hover:text-brand-300'
  }`;

export function Header() {
  const { t } = useTranslation();
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const breakpoint = NAV_BREAKPOINT[useA11yStore((s) => s.fontScale)];

  // Sahifa almashganda mobil menyuni yopamiz
  useEffect(() => setMenuOpen(false), [pathname, hash]);

  // Header balandligi CSS o'zgaruvchiga — anchor scroll header ostida qolmasin
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() =>
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      {/* ── Yuqori ingichka panel ── */}
      <div className="relative bg-brand-950 text-white">
        <div className="container-page flex h-10 items-center justify-between gap-3">
          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageSwitcher />
            <span aria-hidden className="mx-1 hidden h-4 w-px bg-white/15 sm:block" />
            <a
              href={TAX_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-white/80 transition hover:text-tilla-200 sm:flex"
            >
              <CalendarDays className="size-3.5" />
              {t('HEADER.KALENDAR')}
            </a>
            <Link
              to="/qr"
              className="hidden items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-white/80 transition hover:text-tilla-200 sm:flex"
            >
              <QrCode className="size-3.5" />
              QR kod
            </Link>
            <span aria-hidden className="mx-1 hidden h-4 w-px bg-white/15 md:block" />
            <NavbarClock className="hidden md:flex" />
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href="https://t.me/soliqservis"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-white/80 transition hover:text-tilla-200"
            >
              <Send className="size-3.5" />
              <span className="hidden sm:inline">{t('CONTACTS.TG_CHANNEL')}</span>
            </a>
            <WeatherToggle />
            <A11yMenu />
            <ThemeToggle />
            <a
              href="tel:1198"
              className="ml-1 flex items-center gap-1.5 rounded-md bg-tilla-300 px-2.5 py-1 text-sm font-bold text-brand-950 transition hover:bg-tilla-200"
            >
              <Phone className="size-3.5" />
              1198
            </a>
          </div>
        </div>
        {/* tilla hoshiya */}
        <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-tilla-400/70 to-transparent" />
      </div>

      {/* ── Asosiy navigatsiya ── */}
      <div className="border-b border-line bg-surface/90 backdrop-blur-xl supports-[backdrop-filter]:bg-surface/80">
        <div className="container-page flex h-[76px] items-center justify-between gap-4">
          <Logo />

          <nav className={`hidden items-center gap-0.5 ${breakpoint.nav}`} aria-label={t('UI.MAIN_MENU')}>
            <NavLink to="/region-data" className={navLinkClass}>
              {t('NAV.REGION_DATA')}
            </NavLink>
            <ServicesMenu />
            {NAV_LINKS.slice(1).map((link) => (
              <NavLink key={link.to} to={link.to} className={navLinkClass}>
                {t(link.label)}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <SearchButton />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t('UI.MENU')}
              className={`grid size-11 place-items-center rounded-lg border border-line bg-surface text-ink transition hover:border-tilla-400 hover:text-brand-700 ${breakpoint.burger}`}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

function Logo() {
  const { t } = useTranslation();
  return (
    <Link to="/" className="group flex min-w-0 items-center gap-3" aria-label={t('HEADER.LOGO')}>
      <img src="/assets/images/icons/logo.svg" alt="" className="size-12 shrink-0 animate-logo" />
      {/* min-w-0 + truncate: tor ekranda yoki katta shriftda logo matni siqiladi, sahifa toshib ketmaydi */}
      <span className="flex min-w-0 flex-col leading-none">
        <span className="truncate font-display text-[1.35rem] font-semibold text-brand-900 dark:text-white">{t('HEADER.LOGO')}</span>
        <span className="mt-1 truncate text-[0.68rem] font-medium tracking-[0.14em] text-muted uppercase">{t('HEADER.LOGOC')}</span>
      </span>
    </Link>
  );
}

/** "Mahsulotlar va xizmatlar" — hover'da ochiladigan ro'yxat (backenddan) */
function ServicesMenu() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { data: services = [], isLoading, isError } = usePublicServices();

  return (
    <div className="group relative">
      <NavLink to="/services/product-and-services" className={navLinkClass}>
        <span className="flex items-center gap-1">
          {t('NAV.PRODANDSERVICES')}
          <ChevronDown className="size-3.5 transition group-hover:rotate-180" />
        </span>
      </NavLink>

      <div className="invisible absolute top-full left-1/2 z-50 w-[560px] -translate-x-1/2 translate-y-2 pt-[18px] opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_60px_-24px_rgba(17,28,55,0.45)]">
          <div className="h-[3px] bg-tilla-400" />
          <div className="max-h-[70vh] overflow-y-auto p-2">
            {isLoading && <p className="p-4 text-sm text-muted">{t('UI.LOADING')}</p>}
            {isError && <p className="p-4 text-sm text-red-500">{t('UI.LOAD_ERROR')}</p>}
            {!isLoading && !isError && services.length === 0 && (
              <p className="p-4 text-sm text-muted">{t('UI.NO_SERVICES')}</p>
            )}
            <div className="grid grid-cols-2 gap-x-1">
              {services.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/product-and-services#${service.id}`}
                  className="group/item flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-ink/85 transition hover:bg-surface-2 hover:text-brand-800 dark:hover:text-brand-200"
                >
                  <span className="line-clamp-2">{pickLocalized(service, 'name', lang)}</span>
                  <span
                    className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${
                      service.kind === 'free'
                        ? 'bg-firuza-50 text-firuza-700 dark:bg-firuza-500/15 dark:text-firuza-200'
                        : 'bg-tilla-50 text-tilla-700 dark:bg-tilla-500/15 dark:text-tilla-200'
                    }`}
                  >
                    {service.kind === 'free' ? t('UI.FREE') : t('UI.PAID')}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <Link
            to="/services/product-and-services"
            className="flex items-center justify-between border-t border-line bg-surface-2/60 px-5 py-3 text-sm font-semibold text-brand-700 transition hover:text-brand-900 dark:text-brand-300"
          >
            {t('NAV.PRODANDSERVICES')}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center border-l-[3px] px-4 py-3 text-[0.95rem] font-medium transition ${
      isActive
        ? 'border-tilla-400 bg-surface-2 text-brand-800 dark:text-brand-200'
        : 'border-transparent text-ink hover:border-line hover:bg-surface-2/60'
    }`;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="right"
      size={340}
      closable={false}
      styles={{ body: { padding: 16 } }}
    >
      <div className="mb-4 flex items-center justify-between">
        <Logo />
        <button type="button" onClick={onClose} aria-label={t('UI.CLOSE')} className="grid size-10 place-items-center rounded-lg hover:bg-surface-2">
          <X className="size-5" />
        </button>
      </div>
      <div aria-hidden className="mb-4 h-px bg-gradient-to-r from-tilla-400 to-transparent" />
      <nav className="flex flex-col gap-0.5">
        <NavLink to="/qr" className={linkClass}>
          <QrCode className="mr-2 size-4" /> QR kod
        </NavLink>
        <NavLink to="/region-data" className={linkClass}>
          {t('NAV.REGION_DATA')}
        </NavLink>
        <NavLink to="/services/product-and-services" className={linkClass}>
          {t('NAV.PRODANDSERVICES')}
        </NavLink>
        {NAV_LINKS.slice(1).map((link) => (
          <NavLink key={link.to} to={link.to} className={linkClass}>
            {t(link.label)}
          </NavLink>
        ))}
        <a href={TAX_CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 border-t border-line px-4 pt-4 pb-3 text-[0.95rem] font-medium text-tilla-700 hover:text-tilla-600 dark:text-tilla-300">
          <CalendarDays className="size-4" /> {t('HEADER.KALENDAR')}
        </a>
        <div className="mt-3">
          <A11yMenu variant="light" />
        </div>
      </nav>
    </Drawer>
  );
}
