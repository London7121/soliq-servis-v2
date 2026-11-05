import { http, request } from './client';
import type { ApiEnvelope } from './types';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponseData {
  sessionId?: string;
  /** sekundlarda */
  expiresAt?: number;
  refreshToken?: string;
  refreshTokenExpiresAt?: number;
}

export const authApi = {
  /** POST /auth/login */
  login: (payload: LoginRequest) =>
    request(http.post<ApiEnvelope<LoginResponseData>>('/auth/login', payload)),

  /** POST /auth/refresh — hozir ishlatilmaydi */
  refresh: (payload: { refreshToken: string }) =>
    request(http.post<ApiEnvelope<LoginResponseData>>('/auth/refresh', payload)),

  /** POST /auth/logout — hozir ishlatilmaydi (chiqishda faqat lokal sessiya tozalanadi) */
  logout: () => request(http.post<void>('/auth/logout', {})),
};
