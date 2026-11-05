import { Suspense } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Select } from 'antd';
import { useNavigate } from 'react-router';
import { PageLoader } from '@/components/ui/FullScreenLoader';
import { PageHero } from '@/components/ui/PageHero';

/** Chap menyu: bo'lim yo'li → tarjima kaliti */
export const OPEN_DATA_NAV = [
  { path: 'leadership', label: 'LEADERSHIP.TITLE' },
  { path: 'hq', label: 'HQ.TITLE' },
  { path: 'regions', label: 'REGIONS.TITLE' },
  { path: 'structure', label: 'STRUCTURE.TITLE' },
  { path: 'licenses', label: 'LICENSES.TITLE' },
  { path: 'awards', label: 'AWARDS.TITLE' },
  { path: 'company-charter', label: 'COMPANY_CHARTER.TITLE' },
  { path: 'issuance-of-shares', label: 'ISSUANCE_OF_SHARES.TITLE' },
  { path: 'supervisory-board', label: 'SUPERVISORY_BOARD.TITLE' },
  { path: 'affiliated-persons', label: 'AFFILIATED_PERSONS.TITLE' },
  { path: 'dividend-amounts', label: 'DIVIDEND_AMOUNTS.TITLE' },
  { path: 'purchases', label: 'purchases.TITLE' },
  { path: 'key-facts', label: 'KEY_FACTS.TITLE' },
  { path: 'adopted-decisions', label: 'ADOPTED_DECISIONS.TITLE' },
  { path: 'purchase-of-shares', label: 'PURCHASE_OF_SHARES.TITLE' },
  { path: 'company-internal-docs', label: 'COMPANY_INTERNAL_DOCS.TITLE' },
  { path: 'committee', label: 'COMMITTEE.TITLE' },
] as const;

/** /open-data/* — chapda bo'limlar menyusi, o'ngda tanlangan bo'lim */
export default function OpenDataLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = OPEN_DATA_NAV.find((item) => pathname.endsWith(`/${item.path}`));

  return (
    <>
      <PageHero
        title={t('NAV.OPEN_DATA')}
        breadcrumbs={[{ label: t('NAV.OPEN_DATA'), to: '/open-data' }, ...(current ? [{ label: t(current.label) }] : [])]}
        className="[&_.container-page]:!py-8"
      />

      <div className="container-page mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Mobil: ochiladigan ro'yxat */}
        <Select
          size="large"
          className="lg:!hidden"
          value={current?.path}
          onChange={(path) => navigate(`/open-data/${path}`)}
          options={OPEN_DATA_NAV.map((item) => ({ value: item.path, label: t(item.label) }))}
        />

        {/* Desktop: yon menyu */}
        <aside className="hidden lg:block">
          <nav className="card sticky top-[calc(var(--header-h)+24px)] max-h-[calc(100vh-var(--header-h)-48px)] space-y-0.5 overflow-y-auto p-2">
            {OPEN_DATA_NAV.map((item) => (
              <NavLink
                key={item.path}
                to={`/open-data/${item.path}`}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive ? 'bg-brand-600 text-white shadow-sm' : 'text-ink/75 hover:bg-surface-2 hover:text-ink'
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 animate-fade-up" key={pathname}>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </>
  );
}
