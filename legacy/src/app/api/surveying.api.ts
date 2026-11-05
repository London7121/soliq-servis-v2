import { inject, Injectable } from '@angular/core';
import { ApiClient } from './http';

export interface SurveyingApplyPayload {
  company_tin: string;
  company_name: string;
  region: string;
  district: string;
  service_type: number[];
  mine: string;
  product: string;
  phone_number: string;
}

@Injectable({ providedIn: 'root' })
export class SurveyingApi {
  private readonly api = inject(ApiClient);

  surveyingList(payload: { page: number; limit: number }) {
    const params = {
      page: String(payload.page),
      limit: String(payload.limit),
    };
    return this.api.get<any>('/public/marksheyder', { params });
  }

  surveyingApply(payload: SurveyingApplyPayload) {
    return this.api.post<any>('/public/marksheyder', payload);
  }
}
