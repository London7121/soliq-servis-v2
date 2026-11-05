import { Component, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { CardModule } from 'primeng/card';
import { ImageModule } from 'primeng/image';
import { DividerModule } from 'primeng/divider';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { ToastModule } from 'primeng/toast';
import { MessageModule } from 'primeng/message';
import { MessageService } from 'primeng/api';

import { WorkerService } from '../../services/worker.service';
import { WorkerInfo } from '../../models/worker.model';
import {
  TaxfreeIdCardComponent,
  TaxfreeWorker,
} from '../../components/taxfree-id-card/taxfree-id-card.component';

@Component({
  selector: 'app-qr-worker-info',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CardModule,
    ImageModule,
    DividerModule,
    TagModule,
    ButtonModule,
    SkeletonModule,
    ToastModule,
    MessageModule,
    TaxfreeIdCardComponent,
  ],
  providers: [MessageService],
  templateUrl: './qr-worker-info.component.html',
  styleUrl: './qr-worker-info.component.css',
})
export class QrWorkerInfoComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly workerService = inject(WorkerService);
  private readonly messageService = inject(MessageService);
  private readonly http = inject(HttpClient);

  worker: WorkerInfo | null = null;
  /** Tax-Free xodimi bo'lsa — yangi (Tax-Free) dizayndagi guvohnoma ko'rsatiladi */
  taxfreeWorker: TaxfreeWorker | null = null;
  loading = true;
  notFound = false;
  urlAddres = 'soliq-servis.uz';
  /** Har bir xodimga tegishli, o'ziga xos QR manzili (shu sahifaga to'g'ridan-to'g'ri olib keladi) */
  qrValue = '';
  /** Ekran o'lchamiga qarab moslashadigan QR o'lchami */
  qrSize = 220;

  ngOnInit(): void {
    this.setQrSizeByViewport();

    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.notFound = true;
      this.loading = false;
      return;
    }

    // QR har doim shu xodimning aynan o'zi uchun bo'lgan to'liq URL manziliga ishora qiladi.
    // Kamera bilan skanerlanganda mobil brauzer to'g'ridan-to'g'ri shu sahifani ochadi.
    // MUHIM: bu yo'l app.routes.ts dagi route bilan bir xil bo'lishi shart.
    this.qrValue = `${this.urlAddres}/worker/qr-information/${id}`;

    this.loadTaxfreeOrWorker(id);
  }

  /** Avval Tax-Free ro'yxatidan qidiramiz, topilmasa — oddiy xodimlar ro'yxatidan */
  private loadTaxfreeOrWorker(id: string): void {
    this.http.get<TaxfreeWorker[]>('assets/data/taxfree-workers.json').subscribe({
      next: (list) => {
        const found = list.find((w) => w.id === id);
        if (found) {
          this.taxfreeWorker = found;
          this.loading = false;
          return;
        }
        this.loadWorker(id);
      },
      error: () => this.loadWorker(id),
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    this.setQrSizeByViewport();
  }

  private loadWorker(id: string): void {
    this.loading = true;
    this.workerService.getWorkerById(id).subscribe({
      next: (data) => {
        this.loading = false;
        if (!data) {
          this.notFound = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Xatolik',
            detail: "Bunday xodim bo'yicha ma'lumot topilmadi",
          });
          return;
        }
        this.worker = data;
      },
      error: () => {
        this.loading = false;
        this.notFound = true;
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail:
            "Ma'lumotlarni yuklashda xatolik yuz berdi (workers.json topilmadimi?)",
        });
      },
    });
  }

  private setQrSizeByViewport(): void {
    const w = window.innerWidth;
    if (w < 420) {
      this.qrSize = 150;
    } else if (w < 768) {
      this.qrSize = 190;
    } else {
      this.qrSize = 230;
    }
  }

  get statusSeverity(): 'success' | 'danger' {
    if (!this.worker) return 'danger';
    return new Date() > new Date(this.worker.validUntil) ? 'danger' : 'success';
  }

  get statusLabel(): string {
    return this.statusSeverity === 'danger'
      ? 'Muddati tugagan'
      : 'Amal qilmoqda';
  }

  get fullName(): string {
    if (!this.worker) return '';
    return `${this.worker.lastName} ${this.worker.firstName} ${this.worker.middleName}`;
  }

  printCard(): void {
    window.print();
  }

  downloadQr(): void {
    const canvas =
      document.querySelector<HTMLCanvasElement>('.qr-block canvas');
    if (!canvas || !this.worker) return;

    const link = document.createElement('a');
    link.download = `qr-${this.worker.certificateNumber}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }
}
