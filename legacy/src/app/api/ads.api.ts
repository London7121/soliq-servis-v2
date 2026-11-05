import { Injectable, inject } from '@angular/core';
import { ApiClient } from './http';
import { AdsItemDto, CreateAdsDto, Page } from './types';
import { TokenStorageService } from '../services/token-storage.service';

@Injectable({ providedIn: 'root' })
export class AdsApi {
  private readonly api = inject(ApiClient);
  private readonly tokenStorage = inject(TokenStorageService);

  list(params: { page?: number; size?: number; sort?: string } = {}) {
    return this.api.get<Page<AdsItemDto>>('/ads', { params });
  }

  getById(id: number) {
    return this.api.get<AdsItemDto>(`/ads/${id}`);
  }

  create(dto: CreateAdsDto, file?: File) {
    const form = new FormData();
    form.append('payload', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
    if (file) form.append('file', file);
    return this.api.post<AdsItemDto>('/ads', form);
  }

  update(id: number, dto: CreateAdsDto, file?: File) {
    const form = new FormData();
    form.append('payload', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
    if (file) form.append('file', file);
    return this.api.put<AdsItemDto>(`/ads/${id}`, form);
  }

  delete(id: number) {
    return this.api.delete<void>(`/ads/${id}`);
  }

  // Admin create endpoint: /api/v1/admin/ads/create
  createAdmin(dto: CreateAdsDto, file?: File) {
    const form = new FormData();
    // send simple fields for broader backend compatibility
    form.append('name', dto.name);
    if (file) form.append('file', file);
    return this.api.post<AdsItemDto>('/admin/ads/create', form);
  }

  // Admin create (JSON) to match swagger CreateOrUpdateAdRequest
  createAdminJson(payload: { id?: number; image_uz?: string; image_ru?: string; image_en?: string; url: string; is_public?: boolean }) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    return this.api.post<any>('/admin/ads/create', payload, { headers });
  }

  // Admin list endpoint: GET /api/v1/admin/ads/list?page=&limit=
  listAdminPaged(payload: { page: number; limit: number }) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const params = { page: String(payload.page), limit: String(payload.limit) } as any;
    return this.api.get<any>('/admin/ads/list', { headers, params });
  }

  // Public ads list: GET /api/v1/public/ads/list?page=&limit=
  listPublic(params: { page?: number; limit?: number } = {}) {
    const qp: any = {};
    if (params.page) qp.page = String(params.page);
    if (params.limit) qp.limit = String(params.limit);
    return this.api.get<any>('/public/ads/list', { params: qp });
  }

  // Admin delete endpoint: DELETE /api/v1/admin/ads/{id}
  deleteAdmin(id: number) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    return this.api.delete<void>(`/admin/ads/${id}`, { headers });
  }

  // Admin hide/unhide endpoint: POST /api/v1/admin/ads/hide/{id}
  hideAdmin(id: number, isPublic: boolean) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    return this.api.post<void>(`/admin/ads/hide/${id}`, { is_public: isPublic }, { headers });
  }
}


