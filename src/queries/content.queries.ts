import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { newsApi, type NewsList } from '@/api/news.api';
import { adsApi } from '@/api/ads.api';
import { vacancyApi } from '@/api/vacancy.api';
import type { PageParams } from '@/api/types';
import { DEMO_CONTENT } from '@/config/demo';
import { DEMO_NEWS } from '@/data/demo/news';
import { DEMO_VACANCIES } from '@/data/demo/announcements';

/** Demo rejimda (config/demo.ts) ro'yxatni API'dagidek sahifalab beradi */
const demoNewsPage = ({ page, limit }: PageParams): NewsList => ({
  items: DEMO_NEWS.slice((page - 1) * limit, page * limit),
  total: DEMO_NEWS.length,
});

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
    queryFn: () => (DEMO_CONTENT ? demoNewsPage(params) : newsApi.publicList(params)),
    placeholderData: keepPreviousData,
  });
}

/**
 * Bitta yangilik (/news/:id). Ochiq API'da id bo'yicha olish yo'q — ro'yxat sahifalarini
 * ketma-ket ko'rib chiqamiz (avval TanStack keshidagi ro'yxatlardan qidiriladi).
 */
/** Backend bir so'rovda ko'pi bilan 10 ta qaytaradi */
const NEWS_SCAN_PAGE = 10;
const NEWS_SCAN_MAX_PAGES = 30;

export function usePublicNewsItem(id: number) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: contentKeys.newsItem(id),
    enabled: Number.isFinite(id) && id > 0,
    queryFn: async () => {
      if (DEMO_CONTENT) return DEMO_NEWS.find((n) => n.id === id) ?? null;
      const cached = queryClient
        .getQueriesData<NewsList>({ queryKey: ['news', 'public'] })
        .flatMap(([, list]) => list?.items ?? [])
        .find((n) => n.id === id);
      if (cached) return cached;

      for (let page = 1; page <= NEWS_SCAN_MAX_PAGES; page++) {
        const list = await newsApi.publicList({ page, limit: NEWS_SCAN_PAGE });
        const found = list.items.find((n) => n.id === id);
        if (found) return found;
        if (!list.items.length || page * NEWS_SCAN_PAGE >= list.total) break;
      }
      return null;
    },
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
    queryFn: () => (DEMO_CONTENT ? { data: { vacancies: DEMO_VACANCIES, count: DEMO_VACANCIES.length } } : vacancyApi.publicList(params)),
    select: (res) => (res.data?.vacancies ?? []).filter((v) => v.is_public),
  });
}
