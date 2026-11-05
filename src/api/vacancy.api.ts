import { http, request, cleanParams } from './client';
import type { ApiEnvelope, PageParams } from './types';

/**
 * Vakansiya / e'lon. `title`, `description` — oddiy matn yoki JSON-satr ko'rinishidagi
 * ko'p tilli obyekt bo'lishi mumkin; `info` — qo'shimcha ma'lumotlar (hudud, tur, maosh ...).
 */
export interface Vacancy {
  id?: number;
  title: string;
  description: string;
  is_public: boolean;
  info?: any;
  created_at?: string;
  updated_at?: string;
}

export interface VacancyApplyPayload {
  firstname: string;
  lastname: string;
  fathername: string;
  birth_date: string;
  phone_number: string;
  pinfl: string | number;
  file_url: string;
  vacancy_id: number;
  /** Qo'shimcha: arizadagi lavozim nomi va JSHSHIR */
  info?: { vacancy_title: string; pinfl: string };
}

export interface VacancyApplication {
  id: number;
  firstname: string;
  lastname: string;
  fathername: string;
  birth_date: string;
  phone_number: string;
  pinfl?: string | number;
  email?: string;
  file_url: string;
  vacancy_id: number;
  created_at: string;
  vacancy_info?: any;
}

export interface ApplicationsParams extends PageParams {
  vacancy_id?: number;
  fio?: string;
  phone_number?: string;
  pinfl?: string;
}

export const vacancyApi = {
  // ---------- Ommaviy ----------

  /** GET /public/vacancy/list?page=&limit= */
  publicList: ({ page, limit }: PageParams) =>
    request(http.get<ApiEnvelope<{ vacancies?: Vacancy[]; count?: number }>>('/public/vacancy/list', { params: { page, limit } })),

  /** POST /public/vacancy/apply */
  apply: (payload: VacancyApplyPayload) => request(http.post<ApiEnvelope<unknown>>('/public/vacancy/apply', payload)),

  // ---------- Admin ----------

  /** GET /admin/vacancy/list?page=&limit= */
  adminList: ({ page, limit }: PageParams) =>
    request(http.get<ApiEnvelope<{ vacancies?: Vacancy[]; count?: number }>>('/admin/vacancy/list', { params: { page, limit } })),

  /** GET /admin/vacancy/{id} */
  adminGetById: (id: number) => request(http.get<ApiEnvelope<Vacancy>>(`/admin/vacancy/${id}`)),

  /** POST /admin/vacancy/create */
  adminCreate: (payload: Vacancy) => request(http.post<ApiEnvelope<Vacancy>>('/admin/vacancy/create', payload)),

  /** PUT /admin/vacancy/{id} */
  adminUpdate: (id: number, payload: Vacancy) => request(http.put<ApiEnvelope<Vacancy>>(`/admin/vacancy/${id}`, payload)),

  /** DELETE /admin/vacancy/{id} */
  adminDelete: (id: number) => request(http.delete<void>(`/admin/vacancy/${id}`)),

  /** POST /admin/vacancy/hide/{id} — { is_public } */
  adminSetPublic: (id: number, isPublic: boolean) =>
    request(http.post<void>(`/admin/vacancy/hide/${id}`, { is_public: isPublic })),

  // ---------- Arizalar (admin) ----------

  /** GET /admin/vacancy/applications?page=&limit=&vacancy_id=&fio=&phone_number=&pinfl= */
  applications: ({ page, limit, ...filters }: ApplicationsParams) =>
    request(
      http.get<ApiEnvelope<{ applications?: VacancyApplication[]; count?: number }>>('/admin/vacancy/applications', {
        params: { page, limit, ...cleanParams(filters) },
      }),
    ),

  /** GET /admin/vacancy/applications/{id} */
  applicationById: (id: number) =>
    request(http.get<ApiEnvelope<VacancyApplication>>(`/admin/vacancy/applications/${id}`)),
};
