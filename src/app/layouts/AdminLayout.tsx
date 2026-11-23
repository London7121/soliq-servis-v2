import { Suspense, useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ConfigProvider, Drawer, theme as antTheme } from 'antd';
import {
  BarChart3,
  Briefcase,
  CreditCard,
  ExternalLink,
  Inbox,
  LayoutGrid,
  LogOut,
  Megaphone,
  Menu,
  MountainSnow,
  Newspaper,
  PhoneIncoming,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { PageLoader } from '@/components/ui/FullScreenLoader';
import { useAuthStore } from '@/stores/auth.store';
import { forceDocumentTheme } from '@/stores/theme.store';
import { Girih } from '@/components/ui/Ornament';

/** Admin menyusi. `label` — tarjima kaliti yoki matn */
const MENU: { label: string; to: string; Icon: LucideIcon }[] = [
  { label: 'NAV.NEWS', to: '/admin/news-list', Icon: Newspaper },
  { label: 'ADS.LIST.TITLE', to: '/admin/ads', Icon: Megaphone },
  { label: 'E’lonlar', to: '/admin/vacancy-admin', Icon: Briefcase },
  { label: 'Murojaatlar', to: '/admin/appeals', Icon: Inbox },
  { label: 'Mahsulotlar va xizmatlar', to: '/admin/products-and-services', Icon: LayoutGrid },
  { label: 'Mahsulotlar va xizmatlar statistikasi', to: '/admin/products-and-services-stats', Icon: BarChart3 },
  { label: 'Murojaatlar (Leads)', to: '/admin/product-and-services-leads', Icon: PhoneIncoming },
  { label: 'Marksheydr', to: '/admin/admin-surveying-apply', Icon: MountainSnow },
  { label: 'Video', to: '/admin/videos', Icon: Video },
  { label: 'VR-kassa', to: '/admin/vr-kassa', Icon: CreditCard },
];

/** Admin panel: chapda menyu, o'ngda sahifa. Doim yorug' rejimda ishlaydi. */
export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  // Admin panel doim yorug' — chiqqanda foydalanuvchi tanlagan tema qaytariladi
  useEffect(() => {
    forceDocumentTheme('light');
    return () => forceDocumentTheme(null);
  }, []);

  return (
    <ConfigProvider theme={{ algorithm: antTheme.defaultAlgorithm, token: { colorBgContainer: '#ffffff' } }}>
      <div className="flex min-h-screen bg-page text-ink">
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 lg:block">
          <Sidebar />
        </aside>
        <Drawer open={open} onClose={() => setOpen(false)} placement="left" size={288} closable={false} styles={{ body: { padding: 0, background: 'var(--color-brand-950)' } }}>
          <Sidebar />
        </Drawer>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-surface/90 px-4 backdrop-blur lg:hidden">
            <button type="button" onClick={() => setOpen(true)} aria-label="Menu" className="grid size-10 place-items-center rounded-lg border border-line hover:border-tilla-400">
              <Menu className="size-5" />
            </button>
            <span className="font-display text-lg font-semibold">Admin panel</span>
          </header>
          <main className="min-w-0 flex-1 p-4 md:p-8">
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>
    </ConfigProvider>
  );
}

function Sidebar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-brand-950 text-white">
      <Girih className="text-white/[0.04]" fade="bottom" size={72} glow={0.35} />
      <div aria-hidden className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-tilla-400/60 via-white/10 to-transparent" />

      <div className="relative flex items-center gap-3 border-b border-white/10 px-5 py-5">
        <img src="/assets/images/icons/logo.svg" alt="" className="size-10" />
        <div>
          <p className="font-display text-lg leading-tight font-semibold">{t('ADMIN.TITLE')}</p>
          <p className="text-[0.68rem] tracking-[0.14em] text-white/55 uppercase">{t('HEADER.LOGO')}</p>
        </div>
      </div>

      <nav className="relative flex-1 space-y-0.5 overflow-y-auto p-3">
        <p className="px-3 pt-2 pb-2 text-[0.68rem] font-semibold tracking-[0.16em] text-tilla-300 uppercase">{t('ADMIN.CONTENT')}</p>
        {MENU.map(({ label, to, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg border-l-[3px] px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'border-tilla-400 bg-white/10 text-white [&>svg]:text-tilla-300'
                  : 'border-transparent text-white/70 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon className="size-[18px] shrink-0" />
            {t(label)}
          </NavLink>
        ))}
      </nav>

      <div className="relative space-y-1 border-t border-white/10 p-3">
        <a href="/" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white">
          <ExternalLink className="size-[18px]" />
          Saytni ochish
        </a>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/', { replace: true });
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-300 hover:bg-red-500/10 hover:text-red-200"
        >
          <LogOut className="size-[18px]" />
          {t('ADMIN.LOGOUT')}
        </button>
      </div>
    </div>
  );
}
