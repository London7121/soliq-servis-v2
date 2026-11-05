import { http, request, cleanParams } from './client';
import type { ApiEnvelope, PageParams } from './types';

/**
 * "Mahsulotlar va xizmatlar" — admin panelda boshqariladigan pullik/bepul xizmatlar katalogi.
 */
export interface ServiceItem {
  id: number;
  name: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  description: string;
  description_uz: string;
  description_ru: string;
  description_en: string;
  advantages: string;
  advantages_uz: string;
  advantages_ru: string;
  advantages_en: string;
  audience: string;
  audience_uz: string;
  audience_ru: string;
  audience_en: string;
  requirements: string;
  requirements_uz: string;
  requirements_ru: string;
  requirements_en: string;
  price: string;
  price_uz: string;
  price_ru: string;
  price_en: string;
  contact_email: string;
  contact_phone: string;
  ip_phone: string;
  procurement_url: string;
  image: string;
  /** 'free' | 'paid' */
  kind: string;
  is_public: boolean;
  position: number;
  created_at: string;
  updated_at: string;
}

export interface ServiceList {
  count: number;
  limit: number;
  offset: number;
  services: ServiceItem[];
}

/** id = 0 → yangi yaratish, aks holda tahrirlash */
export type SaveServicePayload = Omit<
  ServiceItem,
  'name' | 'description' | 'advantages' | 'audience' | 'requirements' | 'price' | 'created_at' | 'updated_at'
>;

export interface ServiceStatItem {
  service_id: number;
  name_uz: string;
  name_ru: string;
  name_en: string;
  contact_email: string;
  contact_phone: string;
  is_public: boolean;
  detail: number;
  call_click: number;
  procurement_click: number;
  leads: number;
}

export interface ServiceStats {
  count: number;
  limit: number;
  offset: number;
  from: string;
  to: string;
  stats: ServiceStatItem[];
}

export interface ServiceStatsParams extends PageParams {
  /** YYYY-MM-DD */
  from?: string;
  /** YYYY-MM-DD */
  to?: string;
  service_id?: number;
}

export type LeadStatus = 'new' | 'in_progress' | 'done' | 'rejected';

export interface Lead {
  id: number;
  service_id: number;
  service_name_uz: string;
  service_name_ru: string;
  service_name_en: string;
  phone_number: string;
  status: LeadStatus;
  note: string;
  ip: string;
  lang: string;
  user_agent: string;
  created_at: string;
  updated_at: string;
}

export interface LeadList {
  count: number;
  limit: number;
  offset: number;
  leads: Lead[];
}

export interface LeadsParams extends PageParams {
  service_id?: number;
  status?: LeadStatus;
}

export type ServiceEventType = 'detail' | 'call_click' | 'procurement_click';

export const servicesApi = {
  // ---------- Ommaviy ----------

  /** GET /public/services/list?page=&limit=&search= */
  publicList: (params: Partial<PageParams> & { search?: string } = {}) =>
    request(http.get<ApiEnvelope<ServiceList>>('/public/services/list', { params: cleanParams(params) })),

  /** GET /public/services/{id} */
  publicGetById: (id: number) => request(http.get<ApiEnvelope<ServiceItem>>(`/public/services/${id}`)),

  /** POST /public/services/lead — "Buyurtma berish" (telefon raqam qoldirish) */
  createLead: (payload: { phone_number: string; service_id: number }) =>
    request(http.post<ApiEnvelope<null>>('/public/services/lead', payload)),

  /** POST /public/services/event — statistika uchun hodisa (ko'rish, qo'ng'iroq, xarid havolasi) */
  trackEvent: (payload: { event_type: ServiceEventType; service_id: number }) =>
    request(http.post<ApiEnvelope<null>>('/public/services/event', payload)),

  // ---------- Admin ----------

  /** GET /admin/services/list?page=&limit=&search= */
  adminList: ({ page, limit, search }: PageParams & { search?: string }) =>
    request(
      http.get<ApiEnvelope<ServiceList>>('/admin/services/list', { params: { page, limit, ...cleanParams({ search }) } }),
    ),

  /** GET /admin/services/{id} */
  adminGetById: (id: number) => request(http.get<ApiEnvelope<ServiceItem>>(`/admin/services/${id}`)),

  /** POST /admin/services/create — id=0 yaratadi, aks holda tahrirlaydi */
  adminSave: (payload: SaveServicePayload) =>
    request(http.post<ApiEnvelope<ServiceItem>>('/admin/services/create', payload)),

  /** POST /admin/file/upload — xizmat rasmi */
  adminUploadImage: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return request(http.post<ApiEnvelope<{ url: string }>>('/admin/file/upload', form));
  },

  /** DELETE /admin/services/{id} */
  adminDelete: (id: number) => request(http.delete<ApiEnvelope<null>>(`/admin/services/${id}`)),

  /** POST /admin/services/hide/{id} — { is_public } */
  adminSetPublic: (id: number, isPublic: boolean) =>
    request(http.post<ApiEnvelope<null>>(`/admin/services/hide/${id}`, { is_public: isPublic })),

  /** POST /sa/services/reorder — { order: [id, id, ...] } */
  adminReorder: (order: number[]) => request(http.post<ApiEnvelope<null>>('/sa/services/reorder', { order })),

  /** GET /admin/services/stats?from=&to=&service_id=&page=&limit= */
  adminStats: ({ page, limit, ...filters }: ServiceStatsParams) =>
    request(
      http.get<ApiEnvelope<ServiceStats>>('/admin/services/stats', { params: { page, limit, ...cleanParams(filters) } }),
    ),

  /** GET /admin/services/leads?page=&limit=&service_id=&status= */
  adminLeads: ({ page, limit, ...filters }: LeadsParams) =>
    request(
      http.get<ApiEnvelope<LeadList>>('/admin/services/leads', { params: { page, limit, ...cleanParams(filters) } }),
    ),

  /** GET /admin/services/leads/{id} */
  adminLeadById: (id: number) => request(http.get<ApiEnvelope<Lead>>(`/admin/services/leads/${id}`)),

  /** POST /admin/services/leads/{id}/status — { status, note } */
  adminUpdateLeadStatus: (id: number, payload: { status: LeadStatus; note: string }) =>
    request(http.post<ApiEnvelope<Lead>>(`/admin/services/leads/${id}/status`, payload)),

  // ---------- Hozir ishlatilmaydi (backendda mavjud) ----------
  legacy: {
    /** PUT /admin/services/{id} — JSON */
    updateJson: (id: number, payload: Partial<ServiceItem>) =>
      request(http.put<ApiEnvelope<ServiceItem>>(`/admin/services/${id}`, payload)),
    /** PUT /admin/services/{id} — multipart: payload(JSON) + file */
    updateMultipart: (id: number, dto: Partial<ServiceItem>, file?: File) => {
      const form = new FormData();
      form.append('payload', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
      if (file) form.append('file', file);
      return request(http.put<ApiEnvelope<ServiceItem>>(`/admin/services/${id}`, form));
    },
  },
};
