import { http, request } from './client';
import type { ApiEnvelope, PageParams, SpringPage } from './types';

export interface NewsItem {
  id: number;
  title_uz?: string;
  title_ru?: string;
  title_en?: string;
  body_uz?: string;
  body_ru?: string;
  body_en?: string;
  image_uz?: string;
  image_ru?: string;
  image_en?: string;
  is_public?: boolean;
  publishDate?: string;
  createdAt?: string;
  created_at?: string;
}

/** Backend ro'yxatni turli nomlarda qaytaradi: `News`/`news`, `Count`/`count` */
interface RawNewsList {
  News?: NewsItem[];
  news?: NewsItem[];
  Count?: number;
  count?: number;
  Limit?: number;
  Offset?: number;
}

export interface NewsList {
  items: NewsItem[];
  total: number;
}

function normalizeList(res: ApiEnvelope<RawNewsList> | RawNewsList | undefined): NewsList {
  const payload: RawNewsList = (res && 'data' in res ? res.data : res) ?? {};
  const items = payload.news ?? payload.News ?? [];
  return { items, total: payload.count ?? payload.Count ?? items.length };
}

/** Yangilik yaratish/tahrirlash formasi (multipart) */
export interface NewsFormValues {
  id?: number;
  title_uz: string;
  title_ru: string;
  title_en: string;
  body_uz: string;
  body_ru: string;
  body_en: string;
  is_public: boolean;
  /** Bitta rasm barcha tillar uchun ishlatiladi */
  image?: File | null;
}

export const newsApi = {
  // ---------- Ommaviy ----------

  /**
   * POST /public/news/list — sayt uchun yangiliklar.
   * Backend `page`/`limit` ni BODY'dan o'qiydi (query'dagisi e'tiborsiz qoladi), `count` — jami soni.
   */
  publicList: async ({ page, limit }: PageParams) =>
    normalizeList(await request(http.post<ApiEnvelope<RawNewsList>>('/public/news/list', { page, limit }))),

  // ---------- Admin ----------

  /** POST /admin/news/list — body: { Limit, Offset } */
  adminList: async ({ page, limit }: PageParams) =>
    normalizeList(
      await request(
        http.post<ApiEnvelope<RawNewsList>>('/admin/news/list', { Limit: limit, Offset: (page - 1) * limit }),
      ),
    ),

  /** GET /admin/news/{id} */
  adminGetById: async (id: number) => {
    const res = await request(http.get<ApiEnvelope<NewsItem> | NewsItem>(`/admin/news/${id}`));
    return ('data' in res ? res.data : res) as NewsItem;
  },

  /**
   * POST /admin/news/create-multipart — yaratish (id yo'q) yoki tahrirlash (id bor).
   * Bitta tanlangan rasm image_uz / image_ru / image_en sifatida yuboriladi.
   */
  save: (values: NewsFormValues) => {
    const form = new FormData();
    if (values.id) form.append('id', String(values.id));
    form.append('title_ru', values.title_ru);
    form.append('title_uz', values.title_uz);
    form.append('title_en', values.title_en);
    form.append('body_ru', values.body_ru);
    form.append('body_uz', values.body_uz);
    form.append('body_en', values.body_en);
    form.append('is_public', String(values.is_public));
    if (values.image) {
      form.append('image_ru', values.image, values.image.name);
      form.append('image_uz', values.image, values.image.name);
      form.append('image_en', values.image, values.image.name);
    }
    return request(http.post<void>('/admin/news/create-multipart', form));
  },

  /** DELETE /admin/news/{id} */
  adminDelete: (id: number) => request(http.delete<void>(`/admin/news/${id}`)),

  // ---------- Eski REST endpoint'lar (hozir ishlatilmaydi, backendda mavjud) ----------
  legacy: {
    /** GET /news?page=&size=&sort= */
    list: (params: { page?: number; size?: number; sort?: string } = {}) =>
      request(http.get<SpringPage<NewsItem>>('/news', { params })),
    /** GET /news/{id} */
    getById: (id: number) => request(http.get<NewsItem>(`/news/${id}`)),
    /** DELETE /news/{id} */
    delete: (id: number) => request(http.delete<void>(`/news/${id}`)),
    /** POST /admin/news/list (bo'sh body) — sahifalashsiz massiv */
    listArray: () => request(http.post<NewsItem[]>('/admin/news/list', {})),
    /** POST /admin/news/get — body: { id } */
    getByIdPost: (id: number) => request(http.post<ApiEnvelope<NewsItem>>('/admin/news/get', { id })),
    /** POST /public/news/list (parametrsiz) */
    publicListAll: async () =>
      normalizeList(await request(http.post<ApiEnvelope<RawNewsList>>('/public/news/list', {}))),
    /** POST /news — multipart: payload(JSON) + file */
    create: (dto: object, file?: File) => request(http.post<NewsItem>('/news', toPayloadForm(dto, file))),
    /** PUT /news/{id} — multipart: payload(JSON) + file */
    update: (id: number, dto: object, file?: File) => request(http.put<NewsItem>(`/news/${id}`, toPayloadForm(dto, file))),
    /** POST /admin/news/create-multipart — faqat id yuborib bitta yangilikni olish */
    fetchMultipartById: (id: number) => {
      const form = new FormData();
      form.append('id', String(id));
      return request(http.post<ApiEnvelope<NewsItem>>('/admin/news/create-multipart', form));
    },
    /** POST /admin/news/create-multipart/{id} — id URL'da */
    fetchMultipartByIdUrl: (id: number) => request(http.post<ApiEnvelope<NewsItem>>(`/admin/news/create-multipart/${id}`, new FormData())),
  },
};

function toPayloadForm(dto: object, file?: File) {
  const form = new FormData();
  form.append('payload', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
  if (file) form.append('file', file);
  return form;
}
