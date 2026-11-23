import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Segmented } from 'antd';
import { Reveal } from '@/components/ui/Reveal';
import { Girih, OrnamentRule, PatternPanel } from '@/components/ui/Ornament';

const STORES = {
  googlePlay: 'https://play.google.com/store/apps/details?id=uz.soliq.mobile',
  appStore: 'https://apps.apple.com/uz/app/soliq/id1518038410',
};

const STATS = [
  { value: '10M+', label: 'SOLIQ_ILOVA.HERO.STATS.USERS' },
  { value: '4.5', label: 'SOLIQ_ILOVA.HERO.STATS.RATING' },
  { value: '24/7', label: 'SOLIQ_ILOVA.HERO.STATS.SUPPORT' },
];

type Category = 'all' | 'soliq' | 'cashback' | 'personal' | 'common' | 'payment' | 'employee';

const TABS: { id: Category; name: string }[] = [
  { id: 'all', name: 'SOLIQ_ILOVA.SERVICES.TABS.ALL' },
  { id: 'soliq', name: 'SOLIQ_ILOVA.SERVICES.TABS.TAX' },
  { id: 'cashback', name: 'SOLIQ_ILOVA.SERVICES.TABS.CASHBACK' },
  { id: 'personal', name: 'SOLIQ_ILOVA.SERVICES.TABS.PERSONAL' },
  { id: 'common', name: 'SOLIQ_ILOVA.SERVICES.TABS.COMMON' },
  { id: 'payment', name: 'SOLIQ_ILOVA.SERVICES.TABS.PAYMENT' },
  { id: 'employee', name: 'SOLIQ_ILOVA.SERVICES.TABS.EMPLOYEE' },
];

const ICON: Record<Exclude<Category, 'all'>, string> = {
  payment: '/assets/icons/pay.svg',
  soliq: '/assets/icons/report.svg',
  personal: '/assets/icons/bell.svg',
  common: '/assets/icons/stat.svg',
  cashback: '/assets/icons/cashback.svg',
  employee: '/assets/icons/employee.svg',
};

/** Ilovadagi xizmatlar (tarjima kalitlari SOLIQ_ILOVA.ITEMS.*) */
const SERVICES: { key: string; cat: Exclude<Category, 'all'> }[] = [
  ...['TAX_PAYMENTS', 'TAX_PENALTIES', 'EDS_PAYMENT', 'FISCAL_MODULE_PAYMENT', 'MOBILE_OPERATORS'].map((key) => ({ key, cat: 'payment' as const })),
  ...['PAY_TAXES', 'PAY_PARENTS_TAXES', 'CLOSE_TAX_DEBT', 'TAX_DEBT_INFO'].map((key) => ({ key, cat: 'soliq' as const })),
  ...['RENT_OUT', 'REGIONAL_ELECTRIC', 'E_SIGNATURE', 'SALARY_CERT', 'RESIDENCY_CERT', 'COMMISSIONER'].map((key) => ({ key, cat: 'personal' as const })),
  ...['TAX_PARTNER', 'SELF_EMPLOYED', 'CHECK_MARKING', 'NATIONAL_CLASSIFIER', 'YOUR_TAX_SERVICE', 'TAXPAYER_INFO', 'CHECK_ORDER', 'MY_HOME'].map((key) => ({
    key,
    cat: 'common' as const,
  })),
  ...['CASHBACK', 'SOLAR_HOME', 'REFUND_OVERPAYMENT', 'TRAVEL_CASHBACK', 'TAX_FREE'].map((key) => ({ key, cat: 'cashback' as const })),
  ...['EMPLOYEE_SURVEY', 'MY_MAHALLA'].map((key) => ({ key, cat: 'employee' as const })),
];

/** "Barchasi" tabida ko'rsatiladigan xizmatlar soni */
const ALL_TAB_LIMIT = 15;

export default function SoliqAppPage() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<Category>('all');
  const services = tab === 'all' ? SERVICES.slice(0, ALL_TAB_LIMIT) : SERVICES.filter((s) => s.cat === tab);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <Girih className="text-brand-900/[0.07] dark:text-white/[0.05]" fade="right" />
        <div className="pointer-events-none absolute -top-32 right-0 size-[30rem] rounded-full bg-firuza-300/20 blur-3xl" />
        <div aria-hidden className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-tilla-300 via-tilla-400 to-transparent" />
        <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-2">
          <div className="animate-fade-up">
            <h1 className="mb-5 text-4xl leading-[1.1] font-semibold md:text-[3.4rem]">{t('SOLIQ_ILOVA.HERO.TITLE')}</h1>
            <p className="mb-8 text-lg text-muted">{t('SOLIQ_ILOVA.HERO.DESC')}</p>
            <StoreButtons />
            <div className="mt-10 flex gap-8 border-t border-line pt-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-semibold text-tilla-600 dark:text-tilla-300">{s.value}</p>
                  <p className="text-sm text-muted">{t(s.label)}</p>
                </div>
              ))}
            </div>
          </div>
          <img src="/assets/images/Carusel.png" alt="" className="mx-auto w-full max-w-lg animate-float drop-shadow-2xl" />
        </div>
      </section>

      {/* ── Xizmatlar ── */}
      <section className="container-page mt-16">
        <h2 className="text-[1.75rem] font-semibold md:text-[2.25rem]">{t('SOLIQ_ILOVA.SERVICES.TITLE')}</h2>
        <OrnamentRule className="mt-4" />
        <p className="mt-4 mb-6 text-muted">{t('SOLIQ_ILOVA.SERVICES.SUBTITLE')}</p>
        <Segmented<Category>
          size="large"
          value={tab}
          onChange={setTab}
          options={TABS.map((tb) => ({ value: tb.id, label: t(tb.name) }))}
          className="mb-8 max-w-full overflow-x-auto"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={`${tab}-${s.key}`} delay={Math.min(i, 8) * 40} className="card card-hover flex items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 dark:bg-brand-500/10">
                <img src={ICON[s.cat]} alt="" className="size-6" />
              </span>
              <h3 className="leading-snug font-semibold">{t(`SOLIQ_ILOVA.ITEMS.${s.key}`)}</h3>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Yuklab olish ── */}
      <section className="container-page mt-16">
        <PatternPanel tone="night" accent="top" fade="radial" className="rounded-xl px-6 py-14 text-center">
          <h2 className="mb-3 text-3xl font-semibold">{t('SOLIQ_ILOVA.DOWNLOAD.TITLE')}</h2>
          <p className="mx-auto mb-8 max-w-xl text-white/85">{t('SOLIQ_ILOVA.DOWNLOAD.DESC')}</p>
          <div className="flex justify-center">
            <StoreButtons light labels={[t('SOLIQ_ILOVA.DOWNLOAD.GOOGLE_PLAY'), t('SOLIQ_ILOVA.DOWNLOAD.APP_STORE')]} />
          </div>
        </PatternPanel>
      </section>
    </>
  );
}

function StoreButtons({ light = false, labels = ['Google Play', 'App Store'] }: { light?: boolean; labels?: [string, string] | string[] }) {
  const cls = light
    ? 'bg-tilla-300 text-brand-950 hover:bg-tilla-200'
    : 'bg-ink text-page hover:opacity-90';
  return (
    <div className="flex flex-wrap gap-3">
      <a target="_blank" rel="noopener noreferrer" href={STORES.googlePlay} className={`rounded-lg px-6 py-3 font-semibold transition ${cls}`}>
        {labels[0]}
      </a>
      <a target="_blank" rel="noopener noreferrer" href={STORES.appStore} className={`rounded-lg px-6 py-3 font-semibold transition ${cls}`}>
        {labels[1]}
      </a>
    </div>
  );
}
