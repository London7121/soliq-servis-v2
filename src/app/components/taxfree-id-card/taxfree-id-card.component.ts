import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  QueryList,
  ViewChildren,
} from '@angular/core';
import QRCode from 'qrcode';

/** Tax-Free xodimi (assets/data/taxfree-workers.json dagi bitta yozuv) */
export interface TaxfreeWorker {
  id: string;
  fullName: string;
  position: string;
  post: string;
  photoUrl: string;
}

/**
 * Tax-Free xodimining guvohnomasi — Figma: Tax-free / Page 1.
 * Kartaning old va orqa tomonini chizadi, ma'lumot `worker` input'idan keladi.
 */
@Component({
  selector: 'app-taxfree-id-card',
  standalone: true,
  templateUrl: './taxfree-id-card.component.html',
  styleUrl: './taxfree-id-card.component.css',
})
export class TaxfreeIdCardComponent implements OnChanges, AfterViewInit {
  @Input({ required: true }) worker!: TaxfreeWorker;
  @ViewChildren('fitText') private fitTexts!: QueryList<ElementRef<HTMLElement>>;

  readonly assets = 'assets/images/taxfree-card/';
  /** Orqa tomondagi QR — shu xodimning o'z sahifasiga olib boradi */
  qrDataUrl = '';
  /** true — kartaning orqa tomoni ko'rinadi */
  flipped = false;

  ngAfterViewInit(): void {
    // Shrift yuklangach o'lchaymiz, aks holda kenglik noto'g'ri chiqadi
    document.fonts.ready.then(() => this.fitTextToCard());
  }

  /**
   * Ism yoki lavozim karta eniga sig'masa, shriftini kichraytiradi.
   * Barcha o'lchamlar --u birligida, shuning uchun nisbat ekran o'lchamiga bog'liq emas
   * va bir marta hisoblash kifoya.
   */
  private fitTextToCard(): void {
    for (const { nativeElement: el } of this.fitTexts) {
      const base = Number(el.dataset['size']);
      el.style.removeProperty('--fit');
      const ratio = el.clientWidth / el.scrollWidth;
      if (ratio < 1) {
        el.style.setProperty('--fit', (base * ratio * 0.97).toFixed(2));
      }
    }
  }

  toggle(): void {
    this.flipped = !this.flipped;
  }

  async ngOnChanges(): Promise<void> {
    // MUHIM: yo'l app.routes.ts dagi `worker/qr-information/:id` bilan bir xil bo'lishi shart
    const url = `${window.location.origin}/worker/qr-information/${encodeURIComponent(this.worker.id)}`;
    // H — markazdagi logo QR'ning bir qismini yopsa ham o'qiladi
    this.qrDataUrl = await QRCode.toDataURL(url, {
      errorCorrectionLevel: 'H',
      margin: 0,
      width: 480,
      color: { dark: '#021945', light: '#ffffff' },
    });
  }
}
