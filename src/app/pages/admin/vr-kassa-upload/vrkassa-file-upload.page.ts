import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileApi, UploadedVideoDto } from '../../../api/file.api';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { FileUploadModule, FileSelectEvent } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-admin-file-upload',
  imports: [
    CommonModule,
    CardModule,
    InputTextModule,
    FileUploadModule,
    ButtonModule,
    ProgressBarModule,
    FormsModule
  ],
  templateUrl: './admin-file-upload.page.html',
  styleUrl: './admin-file-upload.page.css'
})
export class VrkassaFileUploadPage {

  prefix = '';
  file?: File;
  loading = false;

  uploaded?: UploadedVideoDto;

  constructor(private fileApi: FileApi) {}

  onFileSelect(event: FileSelectEvent): void {
    this.file = event.files?.[0];
  }

  upload(): void {
    if (!this.file || !this.prefix || this.loading) return;

    this.loading = true;

    this.fileApi.uploadVideo(this.file, this.prefix).subscribe({
      next: (res) => {
        this.uploaded = res?.data;
        this.file = undefined;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Fayl yuklashda xatolik');
      }
    });
  }
}
