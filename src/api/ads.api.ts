import { http, request } from './client';
import type { ApiEnvelope, PageParams, SpringPage } from './types';

export interface AdItem {
  id: number;
  url?: string;
  name?: string;
  image_uz?: string;
  image_ru?: string;
  image_en?: string;
  is_public?: boolean;
  created_at?: string;
  createdAt?: string;
  fileUrl?: string;
}

export interface SaveAdPayload {
  id?: number;
  url: string;
  image_uz?: string;
  image_ru?: string;
  image_en?: string;
  is_public?: boolean;
}

/** Backend ro'yxatni turli nomlarda qaytarishi mumkin */
interface RawAdsList {
  advertisements?: AdItem[];
  Rows?: AdItem[];
  ads?: AdItem[];
  content?: AdItem[];
  totalRows?: number;
  count?: number;
  total?: number;
  totalElements?: number;
}

export interface AdsList {
  items: AdItem[];
  total: number;
}

function normalizeList(res: ApiEnvelope<RawAdsList> | RawAdsList | undefined): AdsList {
  const payload: RawAdsList = (res && 'data' in res ? res.data : res) ?? {};
  const items = payload.advertisements ?? payload.Rows ?? payload.ads ?? payload.content ?? [];
  const total = payload.totalRows ?? payload.count ?? payload.total ?? payload.totalElements ?? items.length;
  return { items, total };
}

export const adsApi = {
  /** GET /public/ads/list?page=&limit= — bosh sahifa reklama karuseli */
  publicList: async (params: Partial<PageParams> = {}) =>
    normalizeList(await request(http.get<ApiEnvelope<RawAdsList>>('/public/ads/list', { params }))),

  /** GET /admin/ads/list?page=&limit= */
  adminList: async ({ page, limit }: PageParams) =>
    normalizeList(await request(http.get<ApiEnvelope<RawAdsList>>('/admin/ads/list', { params: { page, limit } }))),

  /** POST /admin/ads/create — JSON (CreateOrUpdateAdRequest) */
  adminSave: (payload: SaveAdPayload) => request(http.post<ApiEnvelope<AdItem>>('/admin/ads/create', payload)),

  /** POST /admin/ads/hide/{id} — { is_public } */
  adminSetPublic: (id: number, isPublic: boolean) =>
    request(http.post<void>(`/admin/ads/hide/${id}`, { is_public: isPublic })),

  /** DELETE /admin/ads/{id} */
  adminDelete: (id: number) => request(http.delete<void>(`/admin/ads/${id}`)),

  // ---------- Eski REST endpoint'lar (hozir ishlatilmaydi, backendda mavjud) ----------
  legacy: {
    /** GET /ads?page=&size=&sort= */
    list: (params: { page?: number; size?: number; sort?: string } = {}) =>
      request(http.get<SpringPage<AdItem>>('/ads', { params })),
    /** GET /ads/{id} */
    getById: (id: number) => request(http.get<AdItem>(`/ads/${id}`)),
    /** POST /ads — multipart: payload(JSON) + file */
    create: (dto: { name: string }, file?: File) => request(http.post<AdItem>('/ads', toPayloadForm(dto, file))),
    /** PUT /ads/{id} — multipart */
    update: (id: number, dto: { name: string }, file?: File) =>
      request(http.put<AdItem>(`/ads/${id}`, toPayloadForm(dto, file))),
    /** DELETE /ads/{id} */
    delete: (id: number) => request(http.delete<void>(`/ads/${id}`)),
    /** POST /admin/ads/create — multipart: name + file */
    createMultipart: (dto: { name: string }, file?: File) => {
      const form = new FormData();
      form.append('name', dto.name);
      if (file) form.append('file', file);
      return request(http.post<AdItem>('/admin/ads/create', form));
    },
  },
};

function toPayloadForm(dto: object, file?: File) {
  const form = new FormData();
  form.append('payload', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
  if (file) form.append('file', file);
  return form;
}
