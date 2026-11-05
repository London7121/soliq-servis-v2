import { Injectable, inject } from '@angular/core';
import { ApiClient } from './http';
import { TokenStorageService } from '../services/token-storage.service';

export interface UploadedVideoDto {
  id: number;
  name: string;
  url: string;
  size?: number;
}

export interface UploadResumeResponse {
  success: boolean;
  data: {
    url: string;
  };
  meta: {
    request_id: string;
    timestamp: string;
  };
}

@Injectable({ providedIn: 'root' })
export class FileApi {
  private readonly api = inject(ApiClient);
  private readonly tokenStorage = inject(TokenStorageService);

  uploadVideo(file: File, prefix: string) {
    const form = new FormData();
    form.append('file', file);
    form.append('prefix', prefix);

    const token =
      this.tokenStorage.getAccessToken() || this.tokenStorage.getRefreshToken();

    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;

    return this.api.post<any>('/admin/file/upload', form, { headers });
  }

  uploadResume(file: File) {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    const maxSize = 5 * 1024 * 1024; // 5MB

    // ❌ type check
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Faqat PDF, DOC va DOCX formatdagi fayllarga ruxsat beriladi');
    }

    // ❌ size check
    if (file.size > maxSize) {
      throw new Error('Fayl hajmi 5MB dan oshmasligi kerak');
    }

    const form = new FormData();
    form.append('file', file);

    return this.api.post<UploadResumeResponse>('/public/file/upload-resume', form);
  }
}
