import { useDeferredValue, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Select } from 'antd';
import {
  CalendarDays,
  Check,
  Clock,
  Copy,
  Home,
  Map as MapIcon,
  MapPin,
  Moon,
  Phone,
  Search,
  SearchX,
  Star,
  UserPlus,
  X,
} from 'lucide-react';
import { STAFF_LOCATIONS, type StaffLocation } from '@/data/locations';
import { useLanguageStore, type Lang } from '@/stores/language.store';
import { Eyebrow, Girih } from '@/components/ui/Ornament';
import { UzMap } from '@/components/map/UzMap';

type Field = 'region' | 'district' | 'fullname' | 'address' | 'worker';

/** Joriy tildagi qiymat; bo'lmasa asosiy (kirill) maydon */
function pick(item: StaffLocation, field: Field, lang: Lang): string {
  const record = item as unknown as Record<string, string | undefined>;
  return (record[`${field}_${lang}`] ?? record[field] ?? '').trim();
}

/** Hududni tildan qat'i nazar aniqlovchi kalit */
const regionKey = (item: StaffLocation) => (item.region_uz ?? item.region).trim();
const districtKey = (item: StaffLocation) => (item.district_uz ?? item.district).trim();

const isHead = (item: StaffLocation) => (item.district_uz ?? '').startsWith('Bo‘lim') || !!item.worker_uz;
const isVacant = (item: StaffLocation) => /vakant|vacant|вакант/i.test(item.fullname_uz || item.fullname || '');
const rank = (item: StaffLocation) => (isHead(item) ? 0 : isVacant(item) ? 2 : 1);

/** Qidiruv uchun: katta-kichik harf, tutuq belgilari va x/h farqi hisobga olinmaydi */
function normalize(s: string): string {
  return (s || '')
    .toLowerCase()
    .replace(/[‘’ʻʼ`'´"]/g, '')
    .replace(/h/g, 'x')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function RegionDataPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);

  const [region, setRegion] = useState('');
  const [district, setDistrict] = useState('');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(normalize(query));

  // Hududlar (chiplar) va umumiy statistika — filtrga bog'liq emas
  const { chips, stats } = useMemo(() => {
    const byRegion = new Map<string, { name: string; count: number }>();
    for (const item of STAFF_LOCATIONS) {
      const key = regionKey(item);
      const entry = byRegion.get(key) ?? { name: pick(item, 'region', lang), count: 0 };
      if (!isVacant(item)) entry.count++;
      byRegion.set(key, entry);
    }
    const people = STAFF_LOCATIONS.filter((i) => !isVacant(i));
    return {
      chips: [...byRegion].map(([key, v]) => ({ key, ...v })),
      stats: {
        regions: byRegion.size,
        staff: new Set(people.map((i) => pick(i, 'fullname', lang))).size,
        districts: new Set(STAFF_LOCATIONS.filter((i) => !isHead(i)).map((i) => `${regionKey(i)}|${districtKey(i)}`)).size,
      },
    };
  }, [lang]);

  const districtOptions = useMemo(() => {
    if (!region) return [];
    const seen = new Map<string, string>();
    for (const item of STAFF_LOCATIONS) {
      if (regionKey(item) === region && !isHead(item)) seen.set(districtKey(item), pick(item, 'district', lang));
    }
    return [...seen].map(([value, label]) => ({ value, label }));
  }, [region, lang]);

  const { groups, total } = useMemo(() => {
    const filtered = STAFF_LOCATIONS.filter((item) => {
      if (region && regionKey(item) !== region) return false;
      if (district && districtKey(item) !== district) return false;
      if (!deferredQuery) return true;
      // Ism har uch tilda, tuman va ichki raqam bo'yicha qidiriladi
      const haystack = [item.fullname_uz, item.fullname_ru, item.fullname_en, item.fullname, pick(item, 'district', lang), pick(item, 'region', lang), item.phone].join(' ');
      return normalize(haystack).includes(deferredQuery);
    });
    const map = new Map<string, StaffLocation[]>();
    for (const item of filtered) {
      const key = regionKey(item);
      map.set(key, [...(map.get(key) ?? []), item]);
    }
    return {
      total: filtered.length,
      groups: [...map].map(([key, items]) => ({
        key,
        name: pick(items[0]!, 'region', lang),
        // Bo'lim rahbari birinchi, vakant o'rinlar oxirida
        items: items.toSorted((a, b) => rank(a) - rank(b)),
        staff: items.filter((i) => !isVacant(i)).length,
      })),
    };
  }, [region, district, deferredQuery, lang]);

  const selectRegion = (key: string) => {
    setRegion((current) => (current === key ? '' : key));
    setDistrict('');
  };

  const clearFilters = () => {
    setQuery('');
    setRegion('');
    setDistrict('');
  };

  const hasFilters = !!(query || region || district);

  return (
    <>
      {/* ── Hero: sarlavha, ko'rsatkichlar va ish tartibi ── */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <Girih className="text-white/[0.06]" fade="right" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-firuza-500/20 blur-3xl" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-transparent" />
        <div className="container-page relative grid gap-10 py-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-16">
          <div className="animate-fade-up">
            <Eyebrow tone="light" className="mb-5">
              <MapPin className="size-3.5" />
              {t('SOLIQAPP.REGION_DATA.EYEBROW')}
            </Eyebrow>
            <h1 className="mb-5 text-[2rem] leading-tight font-semibold md:text-[2.75rem]">{t('SOLIQAPP.REGION_DATA.HERO_TITLE')}</h1>
            <p className="mb-6 max-w-2xl text-white/80">{t('SOLIQAPP.REGION_DATA.SUBTITLE')}</p>
            <ul className="flex flex-wrap gap-2 text-sm" aria-label={t('SOLIQAPP.REGION_DATA.SCHEDULE')}>
              <li className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 [&>svg]:text-tilla-300">
                <CalendarDays className="size-4" />
                {t('SOLIQAPP.REGION_DATA.WORK_DAYS')} <b>9:00 – 18:00</b>
              </li>
              <li className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 [&>svg]:text-tilla-300">
                <Clock className="size-4" />
                {t('SOLIQAPP.REGION_DATA.LUNCH')} <b>13:00 – 14:00</b>
              </li>
              <li className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 [&>svg]:text-tilla-300">
                <Moon className="size-4" />
                {t('SOLIQAPP.REGION_DATA.DAYS_OFF')}
              </li>
            </ul>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
            {[
              [stats.regions, 'SOLIQAPP.REGION_DATA.STAT_REGIONS'],
              [stats.districts, 'SOLIQAPP.REGION_DATA.STAT_DISTRICTS'],
              [stats.staff, 'SOLIQAPP.REGION_DATA.STAT_STAFF'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/12 bg-white/[0.04] p-3 text-center backdrop-blur">
                <b className="block font-display text-3xl font-semibold text-tilla-200">{value}</b>
                <span className="mt-1 block text-xs text-white/65">{t(String(label))}</span>
              </div>
            ))}
            </div>
          </div>

          {/* Interaktiv xarita: hudud bosilsa — ro'yxat shu hudud bo'yicha filtrlanadi va unga suriladi */}
          <div className="animate-fade-up [animation-delay:120ms]">
            <UzMap
              items={chips.map((c) => ({ key: c.key, label: c.name, count: c.count }))}
              selected={region}
              onSelect={(key) => {
                selectRegion(key);
                requestAnimationFrame(() => document.getElementById('region-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
              }}
              countLabel={t('SOLIQAPP.REGION_DATA.STAT_STAFF')}
              ariaLabel={t('SOLIQAPP.REGION_DATA.MAP')}
            />
            <p className="mt-3 text-center text-xs text-white/55">{t('SOLIQAPP.REGION_DATA.MAP_HINT')}</p>
          </div>
        </div>
      </section>

      {/* ── Filtrlar ── */}
      <section id="region-results" className="scroll-mt-[var(--header-h)] sticky top-[var(--header-h)] z-30 border-b border-line bg-page/90 backdrop-blur-xl">
        <div className="container-page space-y-3 py-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              size="large"
              allowClear
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              prefix={<Search className="mr-1 size-4 text-muted" />}
              placeholder={t('SOLIQAPP.REGION_DATA.SEARCH')}
              aria-label={t('SOLIQAPP.REGION_DATA.SEARCH')}
            />
            {districtOptions.length > 0 && (
              <Select
                size="large"
                value={district || undefined}
                onChange={(v) => setDistrict(v ?? '')}
                allowClear
                showSearch={{ optionFilterProp: 'label' }}
                placeholder={t('NAV.ALL_DISTRICTS')}
                options={districtOptions}
                className="sm:!w-72"
                suffixIcon={<MapIcon className="size-4" />}
              />
            )}
          </div>

          <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label={t('SOLIQAPP.REGION_DATA.VILOYAT')}>
            <Chip active={!region} onClick={() => selectRegion('')}>
              {t('SOLIQAPP.REGION_DATA.CHOOSE')}
            </Chip>
            {chips.map((chip) => (
              <Chip key={chip.key} active={region === chip.key} onClick={() => selectRegion(chip.key)}>
                {chip.name}
                <span className="ml-1.5 rounded-full bg-black/5 px-1.5 text-xs dark:bg-white/10">{chip.count}</span>
              </Chip>
            ))}
          </div>

          <p className="flex items-center gap-3 text-sm text-muted" aria-live="polite">
            {t('SOLIQAPP.REGION_DATA.FOUND', { count: total })}
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">
                <X className="size-3.5" />
                {t('SOLIQAPP.REGION_DATA.RESET')}
              </button>
            )}
          </p>
        </div>
      </section>

      {/* ── Natijalar: hududlar bo'yicha guruh ── */}
      <div className="container-page mt-8 space-y-10">
        {groups.map((group) => (
          <section key={group.key}>
            <header className="mb-4 flex items-baseline justify-between gap-3 border-b border-line pb-3">
              <h2 className="text-xl font-semibold">{group.name}</h2>
              <span className="text-sm text-muted">{t('SOLIQAPP.REGION_DATA.STAFF_COUNT', { count: group.staff })}</span>
            </header>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => (
                <StaffCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}

        {total === 0 && (
          <div className="card flex flex-col items-center gap-3 py-16 text-center">
            <SearchX className="size-10 text-muted" />
            <h3 className="text-lg font-bold">{t('SOLIQAPP.REGION_DATA.NO_DATA_TITLE')}</h3>
            <p className="text-muted">{t('SOLIQAPP.REGION_DATA.NO_DATA_DESC')}</p>
            <button type="button" onClick={clearFilters} className="mt-2 rounded-xl border border-line px-4 py-2 font-semibold hover:border-brand-400">
              {t('SOLIQAPP.REGION_DATA.RESET')}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex shrink-0 items-center rounded-full border px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition ${
        active
          ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
          : 'border-line bg-surface text-ink/80 hover:border-brand-300 hover:text-brand-700'
      }`}
    >
      {children}
    </button>
  );
}

function StaffCard({ item }: { item: StaffLocation }) {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const [copied, setCopied] = useState(false);

  const head = isHead(item);
  const vacant = isVacant(item);
  const name = pick(item, 'fullname', lang);
  const address = pick(item, 'address', lang);
  const phone = (item.phone || '').trim();
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('');

  const copyPhone = async () => {
    if (!phone || !navigator.clipboard) return;
    await navigator.clipboard.writeText(phone);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article
      className={`card flex flex-col p-5 transition hover:shadow-[var(--shadow-card-hover)] ${
        head ? 'border-brand-300 ring-1 ring-brand-200 dark:border-brand-700 dark:ring-brand-800' : ''
      } ${vacant ? 'border-dashed opacity-75' : ''}`}
    >
      <div className="mb-4 flex items-start gap-3">
        <span
          aria-hidden
          className={`grid size-12 shrink-0 place-items-center rounded-xl font-bold ${
            vacant
              ? 'bg-surface-2 text-muted'
              : head
                ? 'bg-brand-900 text-tilla-200'
                : 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
          }`}
        >
          {vacant ? <UserPlus className="size-5" /> : initials}
        </span>
        <div className="min-w-0">
          {head && (
            <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-tilla-100 px-2 py-0.5 text-[11px] font-bold text-tilla-700 dark:bg-tilla-500/15 dark:text-tilla-300">
              <Star className="size-3 fill-current" />
              {t('SOLIQAPP.REGION_DATA.HEAD')}
            </span>
          )}
          <h3 className="leading-snug font-bold">{vacant ? t('SOLIQAPP.REGION_DATA.VACANT') : name}</h3>
          {!head && (
            <span className="mt-0.5 flex items-center gap-1 text-sm text-muted">
              <MapPin className="size-3.5" />
              {pick(item, 'district', lang)}
            </span>
          )}
        </div>
      </div>

      <div className="mb-4 flex-1 space-y-2 text-sm">
        {phone && (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-2 px-3 py-2">
            <span className="text-muted">{t('CONTACTS.INTERNAL_PHONE')}</span>
            <span className="flex items-center gap-2">
              <b className="font-mono text-base">{phone}</b>
              <button
                type="button"
                onClick={copyPhone}
                aria-label={t('SOLIQAPP.REGION_DATA.COPY')}
                title={t(copied ? 'SOLIQAPP.REGION_DATA.COPIED' : 'SOLIQAPP.REGION_DATA.COPY')}
                className="grid size-7 place-items-center rounded-lg text-muted hover:bg-surface hover:text-brand-600"
              >
                {copied ? <Check className="size-4 text-firuza-500" /> : <Copy className="size-4" />}
              </button>
            </span>
          </div>
        )}
        {address && (
          <p className="flex gap-2 text-muted" title={address}>
            <Home className="mt-0.5 size-4 shrink-0" />
            <span className="line-clamp-2">{address}</span>
          </p>
        )}
      </div>

      {(phone || item.map) && (
        <div className="flex gap-2">
          {phone && (
            // Ichki raqamga markaziy raqam orqali: "," — ulangandan keyin pauza, so'ng ichki raqam teriladi
            <a
              href={`tel:+998${item.internal_phone || '712029898'},${phone}`}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <Phone className="size-4" />
              {t('SOLIQAPP.REGION_DATA.CALLREGION')}
            </a>
          )}
          {item.map && (
            <a
              href={item.map}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-line px-3 py-2 text-sm font-semibold transition hover:border-brand-400 hover:text-brand-700"
            >
              <MapIcon className="size-4" />
              {t('SOLIQAPP.REGION_DATA.MAPOPEN')}
            </a>
          )}
        </div>
      )}
    </article>
  );
}
