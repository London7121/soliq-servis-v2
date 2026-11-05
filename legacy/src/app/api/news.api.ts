import { Injectable, inject } from '@angular/core';
import { ApiClient } from './http';
import { CreateOrUpdateNewsRequest, NewsItemDto, NewsListResponse, Page } from './types';
import { TokenStorageService } from '../services/token-storage.service';

@Injectable({ providedIn: 'root' })
export class NewsApi {
  private readonly api = inject(ApiClient);
  private readonly tokenStorage = inject(TokenStorageService);

  list(params: { page?: number; size?: number; sort?: string } = {}) {
    return this.api.get<Page<NewsItemDto>>('/news', { params });
  }

  // Some backends return a plain array without paging
  listArray() {
    return this.api.post<NewsItemDto[]>('/admin/news/list', {});
  }

  // Paginated list via POST body: { page, limit }
  listPaged(payload: { page: number; limit: number }) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    // Backend expects Limit/Offset or page/limit; here map page→Offset
    const body: any = { Limit: payload.limit, Offset: (payload.page - 1) * payload.limit };
    return this.api.post<NewsListResponse>('/admin/news/list', body, { headers });
  }

  getById(id: number) {
    return this.api.get<NewsItemDto>(`/news/${id}`);
  }

  // Admin endpoint: GET /api/v1/admin/news/{id}
  getAdminById(id: number) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    return this.api.get<any>(`/admin/news/${id}`, { headers });
  }

  // Some backends require POST to fetch a single item
  getByIdPost(id: number) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    return this.api.post<any>('/admin/news/get', { id }, { headers });
  }

  create(dto: CreateOrUpdateNewsRequest, file?: File) {
    const form = new FormData();
    form.append('payload', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
    if (file) form.append('file', file);
    return this.api.post<NewsItemDto>('/news', form);
  }

  update(id: number, dto: CreateOrUpdateNewsRequest, file?: File) {
    const form = new FormData();
    form.append('payload', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
    if (file) form.append('file', file);
    return this.api.put<NewsItemDto>(`/news/${id}`, form);
  }

  delete(id: number) {
    return this.api.delete<void>(`/news/${id}`);
  }

  // Admin delete endpoint: DELETE /admin/news/{id}
  deleteAdmin(id: number) {
    const token = this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    return this.api.delete<void>(`/admin/news/${id}`, { headers });
  }

  // Create or update news via multipart with flat fields per backend contract
  createMultipart(form: FormData) {
    return this.api.post<void>('/admin/news/create-multipart', form);
  }

  // Fetch single news via the same multipart endpoint by sending only id
  fetchMultipartById(id: number) {
    const fd = new FormData();
    fd.append('id', String(id));
    return this.api.post<any>('/admin/news/create-multipart', fd);
  }

  // Alternative: id in URL path
  fetchMultipartByIdUrl(id: number) {
    const fd = new FormData();
    return this.api.post<any>(`/admin/news/create-multipart/${id}`, fd);
  }

  // Public news for homepage slider
  publicList() {
    return this.api.post<any>('/public/news/list', {});
  }

  publicListPaged(payload: { page: number; limit: number }) {
    const params: any = { page: String(payload.page), limit: String(payload.limit) };
    // POST with query params (?page=&limit=) as required by backend
    return this.api.post<any>('/public/news/list', {}, { params });
  }
}


