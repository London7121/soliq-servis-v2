import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { newsApi } from '@/api/news.api';
import { adsApi } from '@/api/ads.api';
import { vacancyApi } from '@/api/vacancy.api';
import type { PageParams } from '@/api/types';

export const contentKeys = {
  news: (scope: 'public' | 'admin', params: PageParams) => ['news', scope, params] as const,
  newsItem: (id: number) => ['news', 'item', id] as const,
  ads: (scope: 'public' | 'admin', params: Partial<PageParams>) => ['ads', scope, params] as const,
  vacancies: (scope: 'public' | 'admin', params: PageParams) => ['vacancies', scope, params] as const,
};

/** Saytdagi yangiliklar */
export function usePublicNews(params: PageParams) {
  return useQuery({
    queryKey: contentKeys.news('public', params),
    queryFn: () => newsApi.publicList(params),
    placeholderData: keepPreviousData,
  });
}

/** Bosh sahifadagi hamkorlar/reklama lentasi */
export function usePublicAds() {
  const params = { page: 1, limit: 20 };
  return useQuery({
    queryKey: contentKeys.ads('public', params),
    queryFn: () => adsApi.publicList(params),
    select: (res) => res.items,
    staleTime: 10 * 60_000,
  });
}

/** E'lonlar va vakansiyalar (faqat ochiq e'lon qilinganlari) */
export function usePublicVacancies(params: PageParams = { page: 1, limit: 100 }) {
  return useQuery({
    queryKey: contentKeys.vacancies('public', params),
    queryFn: () => vacancyApi.publicList(params),
    select: (res) => (res.data?.vacancies ?? []).filter((v) => v.is_public),
  });
}
