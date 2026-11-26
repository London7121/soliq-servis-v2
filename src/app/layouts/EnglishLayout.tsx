import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { Drawer, Dropdown } from 'antd';
import { ChevronDown, Globe, Home, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { PageLoader } from '@/components/ui/FullScreenLoader';
import { useLanguageStore } from '@/stores/language.store';
import { A11yMenu } from '@/components/layout/header/A11yMenu';
import { HolidayBanner, WeatherLayer, WeatherToggle } from '@/components/effects/WeatherLayer';
import { Girih, OrnamentRule } from '@/components/ui/Ornament';
import { PageCurtain } from '@/components/effects/PageCurtain';
import { LiquidGlassFilters } from '@/components/effects/LiquidGlass';

/**
 * Inglizcha Tax-Free sayti (/en/*) — chet ellik sayyohlar uchun.
 * Sahifa ochilganda til avtomatik EN qilinadi.
 */
const MENU = [
  { label: 'How it Works', to: '/en/taxfree-steps' },
  { label: 'Refund calculator', to: '/en/refund-calculator' },
  { label: 'Locations', to: '/en/taxfree-locations' },
  { label: 'Video gallery', to: '/en/taxfree-videos' },
  { label: 'FAQ', to: '/en/taxfree-faq' },
];

/** Hozircha faqat O'zbekcha (asosiy sayt) ishlaydi, qolganlari tayyorlanmoqda */
const LANGUAGES = [
  { code: 'uz', label: 'Oʻzbek', flag: '🇺🇿', enabled: true },
  { code: 'ru', label: 'Русский', flag: '🇷🇺', enabled: false },
  { code: 'en', label: 'English', flag: '🇬🇧', enabled: false },
  { code: 'zh', label: '中文', flag: '🇨🇳', enabled: false },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', enabled: false },
];

export default function EnglishLayout() {
  const setLang = useLanguageStore((s) => s.setLang);

  useEffect(() => {
    if (useLanguageStore.getState().lang !== 'en') setLang('en');
  }, [setLang]);

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <EnNavbar />
      <HolidayBanner />
      <PageCurtain />
      <LiquidGlassFilters />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <EnFooter />
      <WeatherLayer />
    </div>
  );
}

function LanguagePicker() {
  const navigate = useNavigate();
  const setLang = useLanguageStore((s) => s.setLang);
  return (
    <Dropdown
      trigger={['click']}
      menu={{
        selectedKeys: ['en'],
        items: LANGUAGES.map((l) => ({
          key: l.code,
          disabled: !l.enabled,
          label: (
            <span className="flex items-center gap-2">
              <span>{l.flag}</span>
              {l.label}
            </span>
          ),
        })),
        onClick: () => {
          setLang('uz');
          navigate('/');
        },
      }}
    >
      <button type="button" className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold transition hover:border-tilla-400">
        <Globe className="size-4" />
        🇬🇧 English
        <ChevronDown className="size-3.5 opacity-60" />
      </button>
    </Dropdown>
  );
}

function EnNavbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 text-[0.9rem] font-medium transition after:absolute after:inset-x-3 after:-bottom-[19px] after:h-[3px] after:origin-left after:bg-tilla-400 after:transition-transform after:duration-300 max-lg:after:hidden ${
      isActive ? 'text-ink after:scale-x-100' : 'text-ink/70 after:scale-x-0 hover:text-brand-700 hover:after:scale-x-100 dark:hover:text-brand-300'
    }`;

  return (
    <header className="glass-bar sticky top-0 z-50 border-b border-line">
      <div aria-hidden className="h-[3px] bg-gradient-to-r from-brand-950 via-tilla-400 to-brand-950" />
      <div className="container-page flex h-[73px] items-center justify-between gap-4">
        {/* Logoda oq qismlar bor — to'q fonda ko'rsatiladi */}
        <Link to="/en" aria-label="Tax Free Uzbekistan" className="relative overflow-hidden rounded-lg bg-brand-950 px-3 py-1.5">
          <img src="/assets/icons/feature/taxfree-logo.svg" alt="Tax Free Uzbekistan" className="relative h-9" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {MENU.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <span className="mx-2 h-6 w-px bg-line" />
          <LanguagePicker />
          <WeatherToggle variant="light" />
          <A11yMenu variant="icon" />
          {/* Asosiy saytga (soliq-servis.uz) qaytish */}
          <Link to="/" title="Soliq-servis main page" aria-label="Soliq-servis main page" className="ml-1 grid size-10 place-items-center rounded-lg bg-brand-900 text-tilla-200 transition hover:bg-brand-700">
            <Home className="size-5" />
          </Link>
        </nav>

        <button type="button" onClick={() => setOpen(true)} aria-label="Menu" className="grid size-11 place-items-center rounded-lg border border-line transition hover:border-tilla-400 lg:hidden">
          <Menu className="size-5" />
        </button>
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} placement="right" size={320} closable={false}>
        <div className="mb-4 flex justify-between">
          <span className="rounded-lg bg-brand-950 px-3 py-1.5">
            <img src="/assets/icons/feature/taxfree-logo.svg" alt="" className="h-8" />
          </span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-10 place-items-center rounded-lg hover:bg-surface-2">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1">
          {MENU.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <div className="mt-3">
            <LanguagePicker />
          </div>
          <div className="mt-3">
            <A11yMenu variant="light" />
          </div>
          <Link to="/" className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-brand-900 px-4 py-3 font-semibold text-white [&>svg]:text-tilla-200">
            <Home className="size-5" />
            Soliq-servis main page
          </Link>
        </nav>
      </Drawer>
    </header>
  );
}

function EnFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-950 text-white">
      <Girih className="text-white/[0.045]" fade="radial" size={96} />
      <div aria-hidden className="relative h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-tilla-500" />
      <div className="container-page relative grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_auto_1.2fr]">
        <div>
          <p className="mb-4 font-display text-2xl font-semibold">Tax Free Uzbekistan</p>
          <OrnamentRule className="mb-5" />
          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            Official tax refund operator for international tourists visiting the Republic of Uzbekistan. Making your Silk Road journey more rewarding.
          </p>
        </div>
        <div>
          <h4 className="mb-5 font-sans text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">Navigation</h4>
          <ul className="space-y-2 text-sm text-white/75">
            {MENU.filter((m) => m.label !== 'Video gallery').map((m) => (
              <li key={m.to}>
                <Link to={m.to} className="group inline-flex items-center gap-2 transition hover:text-white">
                  <span aria-hidden className="size-1 rotate-45 bg-tilla-400/60 transition group-hover:bg-tilla-300" />
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-sans text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">QR code</h4>
          <a href="https://taplink.cc/taxfreeuzbekistan?from=qr" target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-white p-1.5 ring-1 ring-tilla-400/50 transition hover:ring-tilla-300">
            <img src="/assets/images/soliq-app/taplink(11).png" alt="Taplink" className="size-28" />
          </a>
        </div>
        <div>
          <h4 className="mb-5 font-sans text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">Contact Information</h4>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 text-tilla-300" />
              <a href="tel:+998712023212" className="transition hover:text-tilla-200">
                +998 71 202 32 12
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 text-tilla-300" />
              <a href="mailto:taxfree@soliqservis.uz" className="transition hover:text-tilla-200">
                taxfree@soliqservis.uz
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 text-tilla-300" />
              <a
                href="https://yandex.uz/maps/10335/tashkent/house/YkAYdAZoSkACQFprfX54dHpkZg==/?ll=69.218355%2C41.295672&z=16"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-tilla-200"
              >
                166 Muqimiy Street, Tashkent city
              </a>
            </li>
          </ul>
          <h4 className="mt-6 mb-2 font-sans text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">Official Website</h4>
          <a href="https://soliq-servis.uz" target="_blank" rel="noopener noreferrer" className="text-sm text-tilla-300 hover:text-tilla-100">
            🌐 soliq-servis.uz
          </a>
          <p className="mt-1 text-sm text-white/60">“Soliq-servis” Joint-Stock Company</p>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/55">
        © {new Date().getFullYear()} State Tax Committee of Uzbekistan. All rights reserved. Managed via Soliq Mobile Application.
      </div>
    </footer>
  );
}
