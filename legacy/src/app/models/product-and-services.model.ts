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
  kind: string;
  is_public: boolean;
  position: number;
  created_at: string;
  updated_at: string;
}

export interface ServiceListData {
  count: number;
  limit: number;
  offset: number;
  services: ServiceItem[];
}

export interface ApiResponse<T> {
  data: T;
  description: string;
  error: string;
  request_id: string;
  status: string;
}

export interface ServiceListParams {
  page: number;
  limit: number;
  search?: string;
}

export interface ServiceStatItem {
  service_id: number;
  name_uz: string;
  name_ru: string;
  name_en: string;
  contact_email: string;
  contact_phone: string;
  is_public: boolean;
  detail: number;
  // order_open: number;
  call_click: number;
  procurement_click: number;
  leads: number;
}

export interface ServiceStatsData {
  count: number;
  limit: number;
  offset: number;
  from: string;
  to: string;
  stats: ServiceStatItem[];
}

export interface ServiceStatsParams {
  from?: string; // YYYY-MM-DD
  to?: string; // YYYY-MM-DD
  service_id?: number;
  page: number;
  limit: number;
}

export interface CreateOrUpdateServiceRequest {
  id: number; // 0 = create, boshqa = update
  name_uz: string;
  name_ru: string;
  name_en: string;
  description_uz: string;
  description_ru: string;
  description_en: string;
  advantages_uz: string;
  advantages_ru: string;
  advantages_en: string;
  audience_uz: string;
  audience_ru: string;
  audience_en: string;
  requirements_uz: string;
  requirements_ru: string;
  requirements_en: string;
  price_uz: string;
  price_ru: string;
  price_en: string;
  contact_email: string;
  contact_phone: string;
  ip_phone: string;
  procurement_url: string;
  image: string; // /admin/file/upload dan qaytgan path
  kind: string;
  is_public: boolean;
  position: number;
}

export interface FileUploadResponseData {
  url: string;
}

export type LeadStatus = 'new' | 'in_progress' | 'done' | 'rejected';

export interface LeadItem {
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

export interface LeadListData {
  count: number;
  limit: number;
  offset: number;
  leads: LeadItem[];
}

export interface LeadListParams {
  page: number;
  limit: number;
  service_id?: number;
  status?: LeadStatus;
}

export interface UpdateLeadStatusRequest {
  status: LeadStatus;
  note: string;
}

export interface CreateLeadRequest {
  phone_number: string;
  service_id: number;
}

export interface CreateEventRequest {
  event_type: 'detail' | 'call_click' | 'procurement_click';
  service_id: number;
}

export interface ServiceCardVM {
  id: string;
  icon: string;
  badgeText: string;
  badgeClass: 'paid' | 'free';
  title: string;
  email: string;
  phone: string;
  ip_phone: string;
  description: string;
  advantages: string[];
  requirements: string;
  priceLabel: string;
  priceValue: string;
  audienceLabel: string;
  audienceValue: string;
  primaryButtonLabel: string;
  procurementUrl: string;
}

export interface GovLink {
  name: string;
  lot: string;
  url: string;
}

export interface ServiceDetailVM {
  id: string;
  title: string;
  isFree: boolean;
  description: string;
  audience: string;
  advantages: string[];
  requirements: string;
  price: string;
  phone: string;
  ip_phone: string;
  email: string;
  procurementUrl: string;
}
