import { Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-open-data-licenses',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './licenses.component.html',
  styleUrl: './licenses.component.css'
})
export class OpenDataLicensesComponent {
  items = [
    // {
    //   thumb: 'assets/images/certificates/license_1_thumb.jpg',
    //   full: 'assets/images/certificates/license_1_big.jpg',
    //   captionKey: 'LICENSES.CERT'
    // },
    // certificate.png (26 MB) o'rniga: to'liq ko'rinish 2480x3508 JPG (~2.5 MB, QR o'qiladi), sahifada kichik thumb
    { thumb: 'assets/images/certificates/certificate_thumb.jpg', full: 'assets/images/certificates/certificate.jpg', captionKey: 'LICENSES.CERT' },
    { thumb: 'assets/images/certificates/sert1.png', full: 'assets/images/certificates/sert1.png', captionKey: 'LICENSES.CERT' },
    { thumb: 'assets/images/certificates/Guvohnoma.jpg', full: 'assets/images/certificates/Guvohnoma.jpg', captionKey: 'LICENSES.CERT' },
    { thumb: 'assets/images/certificates/licence_2.jpg', full: 'assets/images/certificates/licence_2.jpg', captionKey: 'LICENSES.CERT' },
    { thumb: 'assets/images/certificates/tasdiqnoma.jpg', full: 'assets/images/certificates/tasdiqnoma.jpg', captionKey: 'LICENSES.CERT' },
    // { thumb: 'assets/Snimok-ekrana-2023-11-14-v-11.56.29-AM.png', full: 'assets/Snimok-ekrana-2023-11-14-v-11.56.29-AM.png', captionKey: 'LICENSES.CERT' }
  ];

  viewerOpen = false;
  viewerSrc = '';
  viewerCaption = '';

  constructor(private translate: TranslateService) {}

  openViewer(src: string, captionKey: string) {
    this.viewerSrc = src;
    this.viewerCaption = this.translate.instant(captionKey);
    this.viewerOpen = true;
  }

  closeViewer() { this.viewerOpen = false; }
}


