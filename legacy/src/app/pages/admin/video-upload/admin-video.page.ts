// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { FileApi } from '../../../api/file.api';

// interface StoredVideo {
//   name: string;
//   url: string;
//   createdAt: number;
// }

// @Component({
//   standalone: true,
//   selector: 'app-admin-video',
//   imports: [CommonModule, FormsModule],
//   templateUrl: './admin-video.page.html',
//   styleUrl: './admin-video.page.css'
// })
// export class AdminVideoPage {

//   file: File | null = null;
//   prefix = '';
//   loading = false;

//   videos: StoredVideo[] = [];

//   constructor(private fileApi: FileApi) {}

//   onFileChange(e: Event) {
//     const input = e.target as HTMLInputElement;
//     if (input.files?.length) {
//       this.file = input.files[0];
//     }
//   }

//   upload() {
//     if (!this.file || !this.prefix || this.loading) return;

//     this.loading = true;

//     this.fileApi.uploadVideo(this.file, this.prefix).subscribe({
//       next: (res) => {
//         this.videos.unshift({
//           name: this.file!.name,
//           url: res?.data?.url,
//           createdAt: Date.now()
//         });

//         this.file = null;
//         this.prefix = '';
//         this.loading = false;
//       },
//       error: () => {
//         this.loading = false;
//         alert('Video yuklashda xatolik');
//       }
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FileApi } from '../../../api/file.api';

interface UploadedFile {
  name: string;
  url: string;
  type: string;
  createdAt: number;
}

const STORAGE_KEY = 'uploaded_files';
const TTL_MS = 10 * 60 * 60 * 1000; // 16 soat

@Component({
  standalone: true,
  selector: 'app-admin-video',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-video.page.html',
  styleUrl: './admin-video.page.css',
})
export class AdminVideoPage implements OnInit {
  file: File | null = null;
  prefix = '';
  loading = false;
  copied: string | null = null;

  files: UploadedFile[] = [];

  constructor(private fileApi: FileApi) {}

  ngOnInit() {
    this.loadFromStorage();
    this.cleanExpired();
  }

  getFileType(name: string): string {
    const ext = name.split('.').pop()?.toLowerCase() || '';
    if (['mp4', 'webm', 'mov', 'avi'].includes(ext)) return 'video';
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext))
      return 'image';
    if (['pdf'].includes(ext)) return 'pdf';
    return 'file';
  }

  getFileIcon(type: string): string {
    const icons: Record<string, string> = {
      video: 'video🎬',
      image: 'rasm🖼️',
      pdf: 'pdf📄',
      file: 'fayl📎',
    };
    return icons[type] ?? '📎';
  }

  onFileChange(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files?.length) {
      this.file = input.files[0];
    }
  }

  upload() {
    if (!this.file || !this.prefix || this.loading) return;

    this.loading = true;
    const fileName = this.file.name;
    const fileType = this.getFileType(fileName);

    this.fileApi.uploadVideo(this.file, this.prefix).subscribe({
      next: (res) => {
        const url = res?.data?.url;

        const entry: UploadedFile = {
          name: this.prefix || fileName,
          url,
          type: fileType,
          createdAt: Date.now(),
        };

        this.files.unshift(entry);
        this.saveToStorage();

        this.file = null;
        this.prefix = '';
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Fayl yuklanmadi');
      },
    });
  }

  copyUrl(url: string) {
    navigator.clipboard.writeText(url).then(() => {
      this.copied = url;
      setTimeout(() => (this.copied = null), 2000);
    });
  }

  deleteFile(index: number) {
    this.files.splice(index, 1);
    this.saveToStorage();
  }

  private saveToStorage() {
    const data = this.files.map((f) => ({ ...f }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  private loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) this.files = JSON.parse(raw);
    } catch {
      this.files = [];
    }
  }

  private cleanExpired() {
    const now = Date.now();
    const before = this.files.length;
    this.files = this.files.filter((f) => now - f.createdAt < TTL_MS);
    if (this.files.length !== before) this.saveToStorage();
  }
}
