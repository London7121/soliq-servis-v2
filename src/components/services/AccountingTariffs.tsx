import { useDeferredValue, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { Collapse, Input, Segmented, Skeleton } from 'antd';
import { Check, Minus, Phone, Search, Sparkles } from 'lucide-react';
import { fetchStaticJson } from '@/api/external.api';
import { useLanguageStore, type Lang } from '@/stores/language.store';
import { formatNumber } from '@/lib/format';
import { PatternPanel } from '@/components/ui/Ornament';

/**
 * «Soliq-servis» AJ buxgalteriya xizmatlari tariflari.
 * Ma'lumot: public/assets/data/accounting-tariffs.json (direktor tasdiqlagan, sentabr 2026) —
 * narxlarni o'zgartirish uchun faqat shu JSON tahrirlanadi, qayta build shart emas.
 * Narx ham, tarifga kiradigan xizmatlar ham hududga (Toshkent / boshqa hududlar) bog'liq.
 */
type Region = 'tashkent' | 'regions';
type Localized = Record<Lang, string>;
/** true — tarifga kiradi, false — kirmaydi, Localized — miqdor bilan ("10 tagacha") */
type Coverage = boolean | Localized;

interface Tier {
  key: string;
  name: Localized;
  /** oyiga, so'mda; null — kelishilgan holda */
  price: Record<Region, number | null>;
}

interface TariffService {
  name: Localized;
  tiers: Record<string, Record<Region, Coverage>>;
}

interface TariffData {
  tiers: Tier[];
  services: TariffService[];
  negotiable: { name: Localized }[];
}

/** Ajratib ko'rsatiladigan tarif */
const RECOMMENDED = 'komfort';
const CONTACT_PHONE = '+998 55 050 90 00';

export function AccountingTariffs() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { data, isLoading } = useQuery({
    queryKey: ['static', 'accounting-tariffs'],
    queryFn: () => fetchStaticJson<TariffData>('accounting-tariffs.json'),
    staleTime: Infinity,
  });

  const [region, setRegion] = useState<Region>('tashkent');
  const [selectedKey, setSelectedKey] = useState(RECOMMENDED);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  if (isLoading || !data) return <Skeleton active paragraph={{ rows: 10 }} className="card p-8" />;

  const tl = (text: Localized) => text[lang] || text.uz;
  const coverage = (s: TariffService, tierKey: string): Coverage => s.tiers[tierKey]?.[region] ?? false;
  const includedCount = (tierKey: string) => data.services.filter((s) => coverage(s, tierKey) !== false).length;
  const filtered = deferredQuery ? data.services.filter((s) => tl(s.name).toLowerCase().includes(deferredQuery)) : data.services;
  const selectedTier = data.tiers.find((tier) => tier.key === selectedKey);

  const priceLabel = (tier: Tier) => {
    const price = tier.price[region];
    return price === null ? t('TARIFFS.NEGOTIABLE') : `${formatNumber(price)} ${t('TARIFFS.SUM')}`;
  };

  const CoverageCell = ({ value }: { value: Coverage }) =>
    typeof value === 'object' ? (
      <span className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
        {tl(value)}
      </span>
    ) : value ? (
      <span aria-label={t('TARIFFS.INCLUDED')} className="inline-grid size-6 place-items-center rounded-full bg-firuza-100 text-firuza-600 dark:bg-firuza-500/15">
        <Check className="size-4" strokeWidth={3} />
      </span>
    ) : (
      <Minus aria-label={t('TARIFFS.NOT_INCLUDED')} className="inline size-4 text-muted/50" />
    );

  return (
    <div className="space-y-10">
      {/* Sarlavha + hudud tanlash */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">{t('TARIFFS.TITLE')}</h2>
          <p className="mt-2 max-w-2xl text-muted">{t('TARIFFS.SUBTITLE')}</p>
        </div>
        <Segmented
          size="large"
          value={region}
          onChange={(v) => setRegion(v as Region)}
          aria-label={t('TARIFFS.REGION')}
          options={[
            { value: 'tashkent', label: t('TARIFFS.TASHKENT') },
            { value: 'regions', label: t('TARIFFS.REGIONS') },
          ]}
        />
      </header>

      {/* Tarif kartochkalari */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {data.tiers.map((tier) => {
          const selected = selectedKey === tier.key;
          const recommended = tier.key === RECOMMENDED;
          const price = tier.price[region];
          return (
            <button
              key={tier.key}
              type="button"
              aria-pressed={selected}
              onClick={() => setSelectedKey(tier.key)}
              className={`relative flex flex-col rounded-[var(--radius-card)] border-2 p-5 text-left transition duration-300 ${
                selected
                  ? 'border-brand-900 bg-brand-900 text-white shadow-[var(--shadow-card-hover)] dark:border-brand-700 dark:bg-brand-800'
                  : 'border-line bg-surface hover:border-tilla-300'
              }`}
            >
              {recommended && (
                <span className="absolute -top-3 left-5 inline-flex items-center gap-1 rounded-full bg-tilla-400 px-2.5 py-0.5 text-[11px] font-bold text-tilla-950 shadow">
                  <Sparkles className="size-3" />
                  {t('TARIFFS.RECOMMENDED')}
                </span>
              )}
              <span className={`mb-3 text-sm font-bold tracking-wide uppercase ${selected ? 'text-white/80' : 'text-brand-600 dark:text-brand-400'}`}>
                {tl(tier.name)}
              </span>
              {price !== null ? (
                <>
                  <span className="font-display text-2xl font-semibold tabular-nums">
                    {formatNumber(price)} <small className="text-sm font-semibold">{t('TARIFFS.SUM')}</small>
                  </span>
                  <span className={`text-sm ${selected ? 'text-white/70' : 'text-muted'}`}>{t('TARIFFS.PER_MONTH')}</span>
                </>
              ) : (
                <span className="font-display text-xl font-semibold">{t('TARIFFS.NEGOTIABLE')}</span>
              )}
              <span className={`mt-4 border-t pt-3 text-sm ${selected ? 'border-white/20 text-white/85' : 'border-line text-muted'}`}>
                <b className={selected ? 'text-white' : 'text-ink'}>{includedCount(tier.key)}</b> {t('TARIFFS.SERVICES_INCLUDED')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Taqqoslash */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold">{t('TARIFFS.COMPARE')}</h3>
          <Input
            allowClear
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            prefix={<Search className="mr-1 size-4 text-muted" />}
            placeholder={t('TARIFFS.SEARCH')}
            className="sm:!w-80"
          />
        </div>

        {/* Kompyuter: to'liq jadval */}
        <div className="card hidden overflow-hidden lg:block">
          <div className="max-h-[70vh] overflow-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10 bg-surface-2">
                <tr>
                  <th className="w-12 px-4 py-3 text-left font-semibold text-muted">№</th>
                  <th className="px-4 py-3 text-left font-semibold">{t('TARIFFS.SERVICE')}</th>
                  {data.tiers.map((tier) => (
                    <th key={tier.key} className={`w-32 px-2 py-3 text-center ${selectedKey === tier.key ? 'bg-brand-600 text-white' : ''}`}>
                      <button type="button" onClick={() => setSelectedKey(tier.key)} className="font-bold">
                        {tl(tier.name)}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((s) => (
                  <tr key={s.name.uz} className="transition hover:bg-surface-2/60">
                    <td className="px-4 py-3 text-muted tabular-nums">{data.services.indexOf(s) + 1}</td>
                    <td className="px-4 py-3">{tl(s.name)}</td>
                    {data.tiers.map((tier) => (
                      <td key={tier.key} className={`px-2 py-3 text-center ${selectedKey === tier.key ? 'bg-brand-50/70 dark:bg-brand-500/5' : ''}`}>
                        <CoverageCell value={coverage(s, tier.key)} />
                      </td>
                    ))}
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={data.tiers.length + 2} className="py-10 text-center text-muted">
                      {t('TARIFFS.NOT_FOUND')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Telefon/planshet: tanlangan tarif bo'yicha ro'yxat */}
        <div className="lg:hidden">
          <Segmented
            block
            value={selectedKey}
            onChange={(v) => setSelectedKey(String(v))}
            options={data.tiers.map((tier) => ({ value: tier.key, label: tl(tier.name) }))}
            className="mb-4 overflow-x-auto"
          />
          {selectedTier && (
            <p className="mb-3 text-sm">
              <b>{tl(selectedTier.name)}</b> · {priceLabel(selectedTier)}{' '}
              {selectedTier.price[region] !== null && t('TARIFFS.PER_MONTH')}
            </p>
          )}
          <ul className="card divide-y divide-line">
            {filtered
              .filter((s) => coverage(s, selectedKey) !== false)
              .map((s) => (
                <li key={s.name.uz} className="flex items-start gap-3 px-4 py-3 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-firuza-500" strokeWidth={3} />
                  <span className="flex-1">{tl(s.name)}</span>
                  {typeof coverage(s, selectedKey) === 'object' && <CoverageCell value={coverage(s, selectedKey)} />}
                </li>
              ))}
          </ul>
          {filtered.some((s) => coverage(s, selectedKey) === false) && (
            <Collapse
              ghost
              className="mt-3"
              items={[
                {
                  key: 'excluded',
                  label: `${t('TARIFFS.NOT_IN_TIER')} (${filtered.filter((s) => coverage(s, selectedKey) === false).length})`,
                  children: (
                    <ul className="space-y-2 text-sm text-muted">
                      {filtered
                        .filter((s) => coverage(s, selectedKey) === false)
                        .map((s) => (
                          <li key={s.name.uz} className="flex gap-2">
                            <Minus className="mt-0.5 size-4 shrink-0" />
                            {tl(s.name)}
                          </li>
                        ))}
                    </ul>
                  ),
                },
              ]}
            />
          )}
        </div>
      </section>

      {/* Kelishuv asosida + bog'lanish */}
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-6">
          <h3 className="mb-4 text-lg font-semibold">{t('TARIFFS.BY_AGREEMENT')}</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {data.negotiable.map((n) => (
              <li key={n.name.uz} className="flex gap-2 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-brand-600" />
                {tl(n.name)}
              </li>
            ))}
          </ul>
        </section>
        <PatternPanel as="section" tone="brand" accent="top" fade="radial" className="flex flex-col justify-center rounded-xl p-6">
          <h3 className="mb-2 text-lg font-semibold">{t('TARIFFS.CTA_TITLE')}</h3>
          <p className="mb-5 text-white/80">{t('TARIFFS.CTA_TEXT')}</p>
          <a
            href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-tilla-300 px-5 py-3 font-semibold text-brand-950 transition hover:bg-tilla-200"
          >
            <Phone className="size-4" />
            {CONTACT_PHONE}
          </a>
        </PatternPanel>
      </div>

      <p className="text-xs text-muted">{t('TARIFFS.SOURCE')}</p>
    </div>
  );
}
