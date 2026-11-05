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
      <div className="flex min-h-screen bg-[#f5f7fb] text-slate-900">
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white lg:block">
          <Sidebar />
        </aside>
        <Drawer open={open} onClose={() => setOpen(false)} placement="left" size={288} closable={false} styles={{ body: { padding: 0 } }}>
          <Sidebar />
        </Drawer>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur lg:hidden">
            <button type="button" onClick={() => setOpen(true)} aria-label="Menu" className="grid size-10 place-items-center rounded-xl hover:bg-slate-100">
              <Menu className="size-5" />
            </button>
            <span className="font-bold">Admin panel</span>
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
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5">
        <img src="/assets/images/icons/logo.svg" alt="" className="size-10" />
        <div>
          <p className="font-display font-extrabold">{t('ADMIN.TITLE')}</p>
          <p className="text-xs text-slate-500">{t('HEADER.LOGO')}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        <p className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">{t('ADMIN.CONTENT')}</p>
        {MENU.map(({ label, to, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-brand-50 font-semibold text-brand-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <Icon className="size-[18px] shrink-0" />
            {t(label)}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-slate-100 p-3">
        <a href="/" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">
          <ExternalLink className="size-[18px]" />
          Saytni ochish
        </a>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/', { replace: true });
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <LogOut className="size-[18px]" />
          {t('ADMIN.LOGOUT')}
        </button>
      </div>
    </div>
  );
}
