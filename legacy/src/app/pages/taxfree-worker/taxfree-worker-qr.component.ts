import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import QRCode from 'qrcode';

/**
 * Demo: xodim guvohnomasiga bosiladigan QR kod.
 * QR manzili sahifa ochilgan host'dan olinadi (window.location.origin),
 * shuning uchun lokal tarmoqda (masalan http://172.18.27.202:4300) ochilsa,
 * telefon bilan skanerlash ham shu manzilga olib boradi.
 */
@Component({
  selector: 'app-taxfree-worker-qr',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="qr-page">
      <h1>Tax Free · QR удостоверения</h1>
      <p class="id">{{ id }}</p>
      <div class="qr">
        @if (qrDataUrl) {
          <img [src]="qrDataUrl" [alt]="'QR ' + id" />
        }
      </div>
      <a class="url" [href]="url">{{ url }}</a>
      <p class="hint">Отсканируйте QR-код камерой телефона</p>
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
      margin-top: calc(-1 * var(--header-offset, 114px));
      background: radial-gradient(circle at 50% 0%, #1f4fbf 0%, #0a2463 45%, #021945 100%);
      color: #fff;
      font-family: 'Public Sans', 'Montserrat', sans-serif;
    }
    .qr-page {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      padding: 40px 16px;
      text-align: center;
    }
    h1 {
      margin: 0;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
    .id {
      margin: 0;
      font-size: 28px;
      font-weight: 800;
      color: #04bff7;
    }
    .qr {
      width: min(80vw, 360px);
      aspect-ratio: 1;
      padding: 16px;
      box-sizing: border-box;
      background: #fff;
      border-radius: 16px;
    }
    .qr img {
      display: block;
      width: 100%;
      height: 100%;
    }
    .url {
      color: #fff;
      font-size: 14px;
      word-break: break-all;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      opacity: 0.75;
    }
  `,
})
export class TaxfreeWorkerQrComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  id = '';
  url = '';
  qrDataUrl = '';

  async ngOnInit(): Promise<void> {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
    // MUHIM: yo'l app.routes.ts dagi `worker/qr-information/:id` bilan bir xil bo'lishi shart
    this.url = `${window.location.origin}/worker/qr-information/${encodeURIComponent(this.id)}`;
    this.qrDataUrl = await QRCode.toDataURL(this.url, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 720,
      color: { dark: '#021945', light: '#ffffff' },
    });
  }
}
