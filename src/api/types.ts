/**
 * Backend bilan umumiy turlar.
 * Domen bo'yicha turlar o'z modulida (news.api.ts, services.api.ts ...) turadi.
 */

/** Ko'pchilik yangi endpoint'lar javobi: `{ data, success, meta }` */
export interface ApiEnvelope<T> {
  data: T;
  success?: boolean;
  status?: string;
  error?: string;
  description?: string;
  request_id?: string;
  meta?: { request_id?: string; timestamp?: string };
}

/** Eski Spring-uslubidagi sahifalash (`/news`, `/ads`) */
export interface SpringPage<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface PageParams {
  page: number;
  limit: number;
}

export type Localized<T extends string> = {
  [K in `${T}_uz` | `${T}_ru` | `${T}_en`]: string;
};
