import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Drawer } from 'antd';
import { CalendarDays, ChevronDown, Menu, Phone, QrCode, Send, X } from 'lucide-react';
import { usePublicServices } from '@/queries/services.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';
import { NavbarClock } from './NavbarClock';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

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

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative inline-block whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold lowercase transition first-letter:uppercase ${
    isActive
      ? 'text-brand-600 dark:text-brand-400'
      : 'text-ink/75 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/5 dark:hover:text-brand-300'
  }`;

export function Header() {
  const { t } = useTranslation();
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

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
      <div className="bg-gradient-to-r from-brand-950 via-brand-900 to-brand-800 text-white">
        <div className="container-page flex h-11 max-w-[1440px] items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <a
              href={TAX_CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold transition hover:bg-white/20 sm:flex"
            >
              <CalendarDays className="size-4" />
              {t('HEADER.KALENDAR')}
            </a>
            <NavbarClock className="hidden md:flex" />
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://t.me/soliqservis"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              <span className="hidden sm:inline">{t('CONTACTS.TG_CHANNEL')}</span>
              <Send className="size-4" />
            </a>
            <ThemeToggle />
            <a
              href="tel:1198"
              className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-sm font-bold text-brand-800 shadow-sm transition hover:bg-brand-50"
            >
              <Phone className="size-4" />
              1198
            </a>
          </div>
        </div>
      </div>

      {/* ── Asosiy navigatsiya ── */}
      <div className="border-b border-line/70 bg-surface/85 backdrop-blur-xl supports-[backdrop-filter]:bg-surface/70">
        <div className="container-page flex h-[72px] max-w-[1440px] items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-0.5 min-[1360px]:flex" aria-label="Asosiy menyu">
            <NavLink to="/qr" className={(s) => `${navLinkClass(s)} !normal-case`}>
              <span className="flex items-center gap-1.5">
                <QrCode className="size-4" />
                QR kod
              </span>
            </NavLink>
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

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
            className="grid size-11 place-items-center rounded-xl border border-line bg-surface text-ink transition hover:border-brand-400 min-[1360px]:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

function Logo() {
  const { t } = useTranslation();
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label={t('HEADER.LOGO')}>
      <img
        src="/assets/images/icons/logo.svg"
        alt=""
        className="size-12 animate-logo"
      />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-lg font-extrabold text-brand-800 dark:text-white">{t('HEADER.LOGO')}</span>
        <span className="text-xs font-medium text-muted">{t('HEADER.LOGOC')}</span>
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

      <div className="invisible absolute top-full left-1/2 z-50 w-[420px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <div className="card max-h-[70vh] overflow-y-auto p-2">
          {isLoading && <p className="p-4 text-sm text-muted">Yuklanmoqda...</p>}
          {isError && <p className="p-4 text-sm text-red-500">Ro‘yxatni yuklab bo‘lmadi</p>}
          {!isLoading && !isError && services.length === 0 && (
            <p className="p-4 text-sm text-muted">Hozircha xizmatlar mavjud emas</p>
          )}
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/product-and-services#${service.id}`}
              className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink/85 transition hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/5 dark:hover:text-brand-300"
            >
              <span className="line-clamp-2">{pickLocalized(service, 'name', lang)}</span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  service.kind === 'free'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                }`}
              >
                {service.kind === 'free' ? 'Bepul' : 'Pullik'}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300' : 'text-ink hover:bg-surface-2'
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
        <button type="button" onClick={onClose} aria-label="Yopish" className="grid size-10 place-items-center rounded-xl hover:bg-surface-2">
          <X className="size-5" />
        </button>
      </div>
      <nav className="flex flex-col gap-1">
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
        <a href={TAX_CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-ink hover:bg-surface-2">
          <CalendarDays className="size-4" /> {t('HEADER.KALENDAR')}
        </a>
      </nav>
    </Drawer>
  );
}
