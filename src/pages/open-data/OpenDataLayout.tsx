import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Drawer } from 'antd';
import { ArrowLeft, ArrowRight, ChevronRight, Home, LayoutGrid, X } from 'lucide-react';
import { PageLoader } from '@/components/ui/FullScreenLoader';
import { Eyebrow, Girih } from '@/components/ui/Ornament';
import { OPEN_DATA_GROUPS, findOpenDataItem, type OpenDataItem } from '@/data/open-data-nav';

/**
 * /open-data — "Shaffoflik markazi".
 *  - /open-data          → kirish sahifasi (OpenDataHub): o'z hero'si, yon menyusiz
 *  - /open-data/<bo'lim> → ixcham sarlavha + guruhlangan yon menyu + bo'lim + oldingi/keyingi
 */
export default function OpenDataLayout() {
  const { pathname } = useLocation();
  const found = findOpenDataItem(pathname);

  if (!found) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    );
  }
  return <SectionShell found={found} />;
}

function SectionShell({ found }: { found: NonNullable<ReturnType<typeof findOpenDataItem>> }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { item, prev, next } = found;

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      {/* Ixcham sarlavha: qaysi guruh, qaysi bo'lim */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <Girih className="text-white/[0.06]" fade="right" size={80} />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-transparent" />
        <div className="container-page relative py-8 md:py-10">
          <nav aria-label="breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[0.8rem] text-white/60">
            <Link to="/" className="flex items-center gap-1.5 transition hover:text-tilla-200">
              <Home className="size-3.5" />
              {t('FOOTER.LINKS.HOME')}
            </Link>
            <ChevronRight className="size-3 text-tilla-400" />
            <Link to="/open-data" className="transition hover:text-tilla-200">
              {t('NAV.OPEN_DATA')}
            </Link>
            <ChevronRight className="size-3 text-tilla-400" />
            <span className="text-white/85">{t(item.label)}</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-5">
              <span className="hidden size-14 shrink-0 rotate-45 place-items-center rounded-lg border border-tilla-400/50 bg-white/[0.06] sm:grid">
                <item.Icon className="size-6 -rotate-45 text-tilla-200" />
              </span>
              <div>
                <Eyebrow tone="light" className="mb-2">
                  {item.group.numeral} · {t(item.group.label)}
                </Eyebrow>
                <h1 className="text-[1.8rem] leading-tight font-semibold md:text-[2.4rem]">{t(item.label)}</h1>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold transition hover:border-tilla-300 hover:text-tilla-200 lg:hidden"
            >
              <LayoutGrid className="size-4" />
              {t('OPEN_DATA.SECTIONS')}
            </button>
          </div>
        </div>
      </section>

      <div className="container-page mt-10 grid gap-10 lg:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+24px)] max-h-[calc(100vh-var(--header-h)-48px)] overflow-y-auto pr-1">
            <SectionNav />
          </div>
        </aside>

        <main className="min-w-0">
          <div key={pathname} className="animate-fade-up">
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </div>
          <PrevNext prev={prev} next={next} />
        </main>
      </div>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} placement="left" size={320} closable={false} styles={{ body: { padding: 16 } }}>
        <div className="mb-4 flex items-center justify-between">
          <span className="font-display text-lg font-semibold">{t('NAV.OPEN_DATA')}</span>
          <button type="button" onClick={() => setMenuOpen(false)} aria-label={t('UI.CLOSE')} className="grid size-10 place-items-center rounded-lg hover:bg-surface-2">
            <X className="size-5" />
          </button>
        </div>
        <SectionNav />
      </Drawer>
    </>
  );
}

/** Guruhlangan menyu: Rim raqamli guruh sarlavhasi, ikonkali bandlar, faolida tilla chiziq */
function SectionNav() {
  const { t } = useTranslation();
  return (
    <nav aria-label={t('OPEN_DATA.SECTIONS')} className="space-y-6">
      <Link to="/open-data" className="group flex items-center gap-2 text-sm font-semibold text-brand-700 dark:text-brand-300">
        <LayoutGrid className="size-4" />
        {t('OPEN_DATA.ALL_SECTIONS')}
        <ArrowRight className="size-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
      </Link>
      {OPEN_DATA_GROUPS.map((group) => (
        <div key={group.key}>
          <p className="mb-2 flex items-center gap-2.5 text-[0.7rem] font-semibold tracking-[0.16em] text-tilla-600 uppercase dark:text-tilla-300">
            <span className="font-display text-sm tracking-normal">{group.numeral}</span>
            <span className="h-px w-4 bg-current" />
            {t(group.label)}
          </p>
          <div className="space-y-0.5 border-l border-line">
            {group.items.map((it) => (
              <NavLink
                key={it.path}
                to={`/open-data/${it.path}`}
                className={({ isActive }) =>
                  `-ml-px flex items-center gap-3 border-l-[3px] py-2 pr-2 pl-3.5 text-sm transition ${
                    isActive
                      ? 'border-tilla-400 bg-surface font-semibold text-brand-800 shadow-[var(--shadow-card)] dark:text-brand-200'
                      : 'border-transparent text-ink/70 hover:border-line hover:text-ink'
                  }`
                }
              >
                <it.Icon className="size-4 shrink-0 opacity-70" />
                <span className="leading-snug">{t(it.label)}</span>
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

/** Kitob varaqlagandek: oldingi / keyingi bo'lim */
function PrevNext({ prev, next }: { prev: OpenDataItem | null; next: OpenDataItem | null }) {
  const { t } = useTranslation();
  const card = 'group flex min-w-0 flex-1 items-center gap-4 rounded-xl border border-line bg-surface p-5 transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]';
  return (
    <nav className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row">
      {prev ? (
        <Link to={`/open-data/${prev.path}`} className={card}>
          <ArrowLeft className="size-5 shrink-0 text-tilla-500 transition group-hover:-translate-x-1" />
          <span className="min-w-0">
            <span className="block text-xs tracking-[0.14em] text-muted uppercase">{t('OPEN_DATA.PREV')}</span>
            <span className="block truncate font-display font-semibold">{t(prev.label)}</span>
          </span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {next && (
        <Link to={`/open-data/${next.path}`} className={`${card} justify-end text-right`}>
          <span className="min-w-0">
            <span className="block text-xs tracking-[0.14em] text-muted uppercase">{t('OPEN_DATA.NEXT')}</span>
            <span className="block truncate font-display font-semibold">{t(next.label)}</span>
          </span>
          <ArrowRight className="size-5 shrink-0 text-tilla-500 transition group-hover:translate-x-1" />
        </Link>
      )}
    </nav>
  );
}
