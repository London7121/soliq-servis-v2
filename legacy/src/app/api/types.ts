export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface NewsItemDto {
  id: number;
  // Multilingual fields
  title_uz?: string;
  title_ru?: string;
  title_en?: string;
  body_uz?: string;
  body_ru?: string;
  body_en?: string;
  image_uz?: string;
  image_ru?: string;
  image_en?: string;
  is_public?: boolean;
  // Common date fields
  publishDate?: string;
  createdAt?: string;
  created_at?: string;
}

// Matches backend contract name
export interface CreateOrUpdateNewsRequest {
  id?: number | null;
  title_uz: string;
  title_ru: string;
  title_en: string;
  body_uz: string;
  body_ru: string;
  body_en: string;
  image_uz?: string;
  image_ru?: string;
  image_en?: string;
  is_public: boolean;
}

export interface AdsItemDto {
  id: number;
  name: string;
  fileUrl?: string;
  createdAt?: string;
}

export interface CreateAdsDto {
  name: string;
}

// Auth
export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  tokenType?: string; // e.g. Bearer
  expiresIn?: number; // seconds
}

export interface AuthResponseMeta { request_id?: string; timestamp?: string; }

// Align to backend shape
export interface AuthResponse {
  data?: {
    expiresAt?: number;
    refreshToken?: string;
    refreshTokenExpiresAt?: number;
    sessionId?: string;
  };
  meta?: AuthResponseMeta;
  success?: boolean;
}

export interface RefreshRequest {
  refreshToken: string;
}

// News list (backend response shape)
export interface NewsListPayload {
  News: NewsItemDto[];
  Count: number;
  Limit: number;
  Offset: number;
}

export type NewsListResponse = NewsListPayload & { data?: NewsListPayload };


