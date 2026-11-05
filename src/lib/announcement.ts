import type { Vacancy } from '@/api/vacancy.api';

/**
 * E'lon / vakansiya. Backendda `vacancy.info` JSON maydonida saqlanadi;
 * eski yozuvlarda maydonlar oddiy satr, yangilarida `{ uz, ru, en }` bo'lishi mumkin —
 * shu modul hammasini bir xil ko'rinishga keltiradi.
 */
export interface I18nText {
  uz: string;
  ru: string;
  en: string;
}

export type AnnouncementType = 'job' | 'news' | 'info';

export interface RegionDataItem {
  id: number;
  name: I18nText;
  districts: { id: number; name: I18nText }[];
}

export interface Announcement {
  id: number;
  type: AnnouncementType;
  expired: boolean;
  expireDate?: string;
  title: I18nText;
  subtitle?: I18nText;
  description: I18nText;
  region?: I18nText;
  regionsData: RegionDataItem[];
  moreData?: I18nText;
  typeWork?: I18nText;
  tasks: I18nText[];
  requirements: I18nText[];
  basic_functions: I18nText[];
  benefits: I18nText[];
  anothers: I18nText[];
  /** Yo'riqnoma va boshqa biriktirilgan fayllar */
  apps: { nameApp: string; url: string }[];
  image?: string;
  /** true — onlayn ariza qabul qilinadi */
  email: boolean;
  locations: { name: I18nText; count: number }[];
  date: string;
}

export const ANNOUNCEMENT_TAGS: Record<AnnouncementType, { label: I18nText; color: string }> = {
  job: { label: { uz: 'Vakansiya', ru: 'Вакансия', en: 'Vacancy' }, color: 'green' },
  info: { label: { uz: 'E’lon', ru: 'Объявление', en: 'Announcement' }, color: 'blue' },
  news: { label: { uz: 'Yangilik', ru: 'Новость', en: 'News' }, color: 'default' },
};

function isI18nText(value: unknown): value is I18nText {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return typeof v.uz === 'string' && typeof v.ru === 'string' && typeof v.en === 'string';
}

export function toI18n(value: unknown, fallback = ''): I18nText {
  if (isI18nText(value)) return value;
  if (typeof value === 'string') return { uz: value, ru: value, en: value };
  return { uz: fallback, ru: fallback, en: fallback };
}

function toI18nArray(value: unknown): I18nText[] {
  return Array.isArray(value) ? value.map((item) => toI18n(item)) : [];
}

const isUrl = (value: unknown): value is string => typeof value === 'string' && /^https?:\/\//i.test(value);

function normalizeApps(apps: unknown): Announcement['apps'] {
  if (!Array.isArray(apps)) return [];
  return apps.flatMap((app) => {
    const { url, nameApp } = (app ?? {}) as { url?: unknown; nameApp?: unknown };
    if (isUrl(url)) return [{ url, nameApp: typeof nameApp === 'string' ? nameApp : 'Fayl' }];
    // Ba'zi yozuvlarda url va nameApp almashib ketgan
    if (isUrl(nameApp)) return [{ url: nameApp, nameApp: typeof url === 'string' ? url : 'Fayl' }];
    return [];
  });
}

function toRegionsData(value: unknown): RegionDataItem[] {
  if (!Array.isArray(value)) return [];
  return value.map((region) => ({
    id: Number(region?.id ?? 0),
    name: toI18n(region?.name),
    districts: Array.isArray(region?.districts)
      ? region.districts.map((d: { id?: unknown; name?: unknown }) => ({ id: Number(d?.id ?? 0), name: toI18n(d?.name) }))
      : [],
  }));
}

/** Backend yozuvini (vacancy) e'lon ko'rinishiga keltiradi */
export function toAnnouncement(row: Vacancy & { regionsData?: unknown }): Announcement {
  const info = (row.info ?? {}) as Record<string, any>;
  const type: AnnouncementType = info.type === 'job' || info.type === 'news' || info.type === 'info' ? info.type : 'info';

  return {
    id: row.id ?? 0,
    type,
    expired: !!info.expired,
    expireDate: typeof info.expireDate === 'string' ? info.expireDate : undefined,
    title: toI18n(info.title ?? row.title ?? ''),
    subtitle: info.subtitle ? toI18n(info.subtitle) : undefined,
    description: toI18n(info.description ?? row.description ?? ''),
    region: info.region ? toI18n(info.region) : undefined,
    regionsData: toRegionsData(info.regionsData ?? row.regionsData),
    moreData: info.moreData ? toI18n(info.moreData) : undefined,
    typeWork: info.typeWork ? toI18n(info.typeWork) : undefined,
    tasks: toI18nArray(info.tasks),
    requirements: toI18nArray(info.requirements),
    basic_functions: toI18nArray(info.basic_functions),
    benefits: toI18nArray(info.benefits),
    anothers: toI18nArray(info.anothers),
    apps: normalizeApps(info.apps),
    image: typeof info.image === 'string' ? info.image : undefined,
    email: !!info.email,
    locations: Array.isArray(info.locations)
      ? info.locations.map((loc: { name?: unknown; count?: unknown }) => ({ name: toI18n(loc?.name), count: Number(loc?.count ?? 0) }))
      : [],
    date: typeof info.date === 'string' ? info.date : (row.created_at ?? ''),
  };
}
