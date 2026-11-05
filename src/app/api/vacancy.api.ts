import { Injectable, inject } from '@angular/core';
import { ApiClient } from './http';
import { TokenStorageService } from '../services/token-storage.service';

export interface VacancyDto {
  id?: number;
  title: string;
  description: string;
  is_public: boolean;
  info?: any;
}

export interface VacancyApplyDto {
  firstname: string;
  lastname: string;
  fathername: string;
  birth_date: string;
  phone_number: string;
  pinfl: number;
  file_url: string;
  vacancy_id: number;
}

@Injectable({ providedIn: 'root' })
export class VacancyApi {
  private readonly api = inject(ApiClient);
  private readonly tokenStorage = inject(TokenStorageService);

  private getAuthHeaders() {
    const token =
      this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();

    return token ? { Authorization: `Bearer ${token}` } : undefined;
  }

  // =========================
  // 🔓 PUBLIC
  // =========================

  publicList(payload: { page: number; limit: number }) {
    const params = {
      page: String(payload.page),
      limit: String(payload.limit),
    };

    return this.api.get<any>('/public/vacancy/list', { params });
  }

  apply(dto: VacancyApplyDto) {
    return this.api.post<any>('/public/vacancy/apply', dto);
  }

  // =========================
  // 🔐 ADMIN
  // =========================

  getById(id: number) {
    const headers = this.getAuthHeaders();
    return this.api.get<any>(`/admin/vacancy/${id}`, { headers });
  }

  create(dto: VacancyDto) {
    const headers = this.getAuthHeaders();
    return this.api.post<any>('/admin/vacancy/create', dto, { headers });
  }

  // =========================
  // 📥 APPLICATIONS (ADMIN)
  // =========================

  privateList(payload: { page: number; limit: number }) {
    const params = {
      page: String(payload.page),
      limit: String(payload.limit),
    };

    return this.api.get<any>('/admin/vacancy/list', { params });
  }

  applicationsList(payload: {
    page: number;
    limit: number;
    vacancy_id?: number;
    fio?: string;
    phone_number?: string;
    pinfl?: string;
  }) {
    const headers = this.getAuthHeaders();

    const params: any = {
      page: String(payload.page),
      limit: String(payload.limit),
    };

    if (payload.vacancy_id) params.vacancy_id = String(payload.vacancy_id);
    if (payload.fio) params.fio = payload.fio;
    if (payload.phone_number) params.phone_number = payload.phone_number;
    if (payload.pinfl) params.pinfl = payload.pinfl;

    return this.api.get<any>('/admin/vacancy/applications', {
      params,
      headers,
    });
  }

  getApplicationById(id: number) {
    const headers = this.getAuthHeaders();
    return this.api.get<any>(`/admin/vacancy/applications/${id}`, { headers });
  }

  // UPDATE
  update(id: number, dto: VacancyDto) {
    const headers = this.getAuthHeaders();
    return this.api.put<any>(`/admin/vacancy/${id}`, dto, { headers });
  }

  // DELETE
  delete(id: number) {
    const headers = this.getAuthHeaders();
    return this.api.delete<void>(`/admin/vacancy/${id}`, { headers });
  }

  //HIDE
  hideVacancy(id: number, isPublic: boolean) {
    const headers = this.getAuthHeaders();
    return this.api.post<void>(
      `/admin/vacancy/hide/${id}`,
      { is_public: isPublic },
      { headers },
    );
  }
}
