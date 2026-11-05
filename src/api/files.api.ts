import { http, request } from './client';
import type { ApiEnvelope } from './types';

export interface UploadedFile {
  url: string;
  name?: string;
  size?: number;
  id?: number;
}

const RESUME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const RESUME_MAX_SIZE = 5 * 1024 * 1024; // 5 MB

export const filesApi = {
  /**
   * POST /admin/file/upload — admin fayl yuklash (video, rasm, VR-kassa fayllari).
   * `prefix` — CDN'dagi papka nomi (masalan: "video", "vr-kassa").
   */
  upload: (file: File, prefix?: string, onProgress?: (percent: number) => void) => {
    const form = new FormData();
    form.append('file', file);
    if (prefix) form.append('prefix', prefix);
    return request(
      http.post<ApiEnvelope<UploadedFile>>('/admin/file/upload', form, {
        onUploadProgress: (e) => e.total && onProgress?.(Math.round((e.loaded / e.total) * 100)),
      }),
    );
  },

  /** POST /public/file/upload-resume — vakansiyaga rezyume (PDF/DOC/DOCX, 5 MB gacha) */
  uploadResume: (file: File, onProgress?: (percent: number) => void) => {
    if (!RESUME_TYPES.includes(file.type)) {
      throw new Error('Faqat PDF, DOC va DOCX formatdagi fayllarga ruxsat beriladi');
    }
    if (file.size > RESUME_MAX_SIZE) {
      throw new Error('Fayl hajmi 5MB dan oshmasligi kerak');
    }
    const form = new FormData();
    form.append('file', file);
    return request(
      http.post<ApiEnvelope<{ url: string }>>('/public/file/upload-resume', form, {
        onUploadProgress: (e) => e.total && onProgress?.(Math.round((e.loaded / e.total) * 100)),
      }),
    );
  },
};
