import { Injectable, inject } from '@angular/core';
import { ApiClient } from '../http';
import { TokenStorageService } from '../../services/token-storage.service';
import {
  ApiResponse,
  CreateEventRequest,
  CreateLeadRequest,
  CreateOrUpdateServiceRequest,
  FileUploadResponseData,
  LeadItem,
  LeadListData,
  LeadListParams,
  ServiceItem,
  ServiceListData,
  ServiceStatsData,
  ServiceStatsParams,
  UpdateLeadStatusRequest,
} from '../../models/product-and-services.model';

@Injectable({ providedIn: 'root' })
export class ProductAndServicesApi {
  private readonly api = inject(ApiClient);
  private readonly tokenStorage = inject(TokenStorageService);

  private authHeaders() {
    const token =
      this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();
    return token ? { Authorization: `Bearer ${token}` } : undefined;
  }

  // Admin list endpoint: GET /api/v1/admin/services/list?page=&limit=&search=
  listAdminPaged(payload: { page: number; limit: number; search?: string }) {
    const headers = this.authHeaders();
    const params: any = {
      page: String(payload.page),
      limit: String(payload.limit),
    };
    if (payload.search) params.search = payload.search;

    return this.api.get<ApiResponse<ServiceListData>>('/admin/services/list', {
      headers,
      params,
    });
  }

  // Admin get by id: GET /api/v1/admin/services/{id}
  getByIdAdmin(id: number) {
    const headers = this.authHeaders();
    return this.api.get<ApiResponse<ServiceItem>>(`/admin/services/${id}`, {
      headers,
    });
  }

  // Fayl yuklash: POST /api/v1/admin/file/upload
  uploadFile(file: File) {
    const headers = this.authHeaders();
    const form = new FormData();
    form.append('file', file);
    return this.api.post<ApiResponse<FileUploadResponseData>>(
      '/admin/file/upload',
      form,
      {
        headers,
      },
    );
  }

  // Yaratish/yangilash: POST /api/v1/admin/services/create (id=0 -> create, aks holda update)
  createOrUpdate(payload: CreateOrUpdateServiceRequest) {
    const headers = this.authHeaders();
    return this.api.post<ApiResponse<ServiceItem>>(
      '/admin/services/create',
      payload,
      {
        headers,
      },
    );
  }

  // Admin update (JSON): PUT /api/v1/admin/services/{id}
  updateAdminJson(id: number, payload: Partial<ServiceItem>) {
    const headers = this.authHeaders();
    return this.api.put<ApiResponse<ServiceItem>>(
      `/admin/services/${id}`,
      payload,
      {
        headers,
      },
    );
  }

  // Admin update (multipart, image bilan): PUT /api/v1/admin/services/{id}
  updateAdmin(id: number, dto: Partial<ServiceItem>, file?: File) {
    const headers = this.authHeaders();
    const form = new FormData();
    form.append(
      'payload',
      new Blob([JSON.stringify(dto)], { type: 'application/json' }),
    );
    if (file) form.append('file', file);
    return this.api.put<ApiResponse<ServiceItem>>(
      `/admin/services/${id}`,
      form,
      {
        headers,
      },
    );
  }

  // Admin delete: DELETE /api/v1/admin/services/{id}
  deleteAdmin(id: number) {
    const headers = this.authHeaders();
    return this.api.delete<ApiResponse<null>>(`/admin/services/${id}`, {
      headers,
    });
  }

  // Admin hide/unhide: POST /api/v1/admin/services/hide/{id}
  hideAdmin(id: number, isPublic: boolean) {
    const headers = this.authHeaders();
    return this.api.post<ApiResponse<null>>(
      `/admin/services/hide/${id}`,
      { is_public: isPublic },
      { headers },
    );
  }

  // Public list: GET /api/v1/public/services/list?page=&limit=&search=
  listPublic(params: { page?: number; limit?: number; search?: string } = {}) {
    const qp: any = {};
    if (params.page) qp.page = String(params.page);
    if (params.limit) qp.limit = String(params.limit);
    if (params.search) qp.search = params.search;
    return this.api.get<ApiResponse<ServiceListData>>('/public/services/list', {
      params: qp,
    });
  }

  // Public get by id: GET /api/v1/public/services/{id}
  getByIdPublic(id: number) {
    return this.api.get<ApiResponse<ServiceItem>>(`/public/services/${id}`);
  }

  // Admin stats: GET /api/v1/admin/services/stats?from=&to=&service_id=&page=&limit=
  getStatsAdmin(payload: ServiceStatsParams) {
    const headers = this.authHeaders();
    const params: any = {
      page: String(payload.page),
      limit: String(payload.limit),
    };
    if (payload.from) params.from = payload.from;
    if (payload.to) params.to = payload.to;
    if (payload.service_id) params.service_id = String(payload.service_id);

    return this.api.get<ApiResponse<ServiceStatsData>>(
      '/admin/services/stats',
      {
        headers,
        params,
      },
    );
  }

  // Admin leads: GET /api/v1/admin/services/leads?page=&limit=&service_id=&status=
  getLeadsAdmin(payload: LeadListParams) {
    const headers = this.authHeaders();
    const params: any = {
      page: String(payload.page),
      limit: String(payload.limit),
    };
    if (payload.service_id) params.service_id = String(payload.service_id);
    if (payload.status) params.status = payload.status;

    return this.api.get<ApiResponse<LeadListData>>('/admin/services/leads', {
      headers,
      params,
    });
  }

  // Admin lead by id: GET /api/v1/admin/services/leads/{id}
  getLeadByIdAdmin(id: number) {
    const headers = this.authHeaders();
    return this.api.get<ApiResponse<LeadItem>>(`/admin/services/leads/${id}`, {
      headers,
    });
  }

  // Admin lead status update: POST /api/v1/admin/services/leads/{id}/status
  updateLeadStatus(id: number, payload: UpdateLeadStatusRequest) {
    const headers = this.authHeaders();
    return this.api.post<ApiResponse<LeadItem>>(
      `/admin/services/leads/${id}/status`,
      payload,
      { headers },
    );
  }

  // Public lead yaratish: POST /api/v1/public/services/lead
  createLead(payload: CreateLeadRequest) {
    return this.api.post<ApiResponse<null>>('/public/services/lead', payload);
  }

  // Public event tracking: POST /api/v1/public/services/event
  trackEvent(payload: CreateEventRequest) {
    return this.api.post<ApiResponse<null>>('/public/services/event', payload);
  }

  // Admin reorder services: POST /api/v1/sa/services/reorder
  reorderServices(order: number[]) {
    const headers = this.authHeaders();

    return this.api.post<ApiResponse<null>>(
      '/sa/services/reorder',
      { order },
      { headers },
    );
  }
}
