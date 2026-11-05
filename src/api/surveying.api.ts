import { http, request } from './client';
import type { ApiEnvelope, PageParams } from './types';

/** Marksheyderlik xizmatiga ariza */
export interface SurveyingApplyPayload {
  company_tin: string;
  company_name: string;
  region: string;
  district: string;
  /** Tanlangan xizmatlar id'lari (data/surveying.ts dagi SURVEYING_SERVICES) */
  service_type: number[];
  mine: string;
  product: string;
  phone_number: string;
}

export interface SurveyingRequest extends SurveyingApplyPayload {
  id: number;
  created_at: string;
}

export interface SurveyingList {
  requests: SurveyingRequest[];
  count: number;
  limit: number;
  offset: number;
}

export const surveyingApi = {
  /** GET /public/marksheyder?page=&limit= — arizalar ro'yxati (admin panelda ko'rsatiladi) */
  list: ({ page, limit }: PageParams) =>
    request(http.get<ApiEnvelope<SurveyingList>>('/public/marksheyder', { params: { page, limit } })),

  /** POST /public/marksheyder — ariza yuborish */
  apply: (payload: SurveyingApplyPayload) => request(http.post<ApiEnvelope<unknown>>('/public/marksheyder', payload)),
};
