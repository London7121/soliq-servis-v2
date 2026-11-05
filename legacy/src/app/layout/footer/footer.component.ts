import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Tag } from 'primeng/tag';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule, Tag, NgIf],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  constructor(private router: Router) {}
  currentYear = new Date().getFullYear();

  counterUrl = '';
  counterLink = 'https://www.uz/ru/res/visitor/index?id=48134';

  ngOnInit(): void {
    this.buildCounterUrl();
  }

  private buildCounterUrl(): void {
    if (typeof window === 'undefined') return; // SSR himoyasi

    document.cookie = 'smart_top=1; path=/';

    const params = new URLSearchParams();
    params.set('id', '48134');
    params.set('r', document.referrer || '');
    params.set('pg', window.location.href);
    params.set('c', document.cookie ? 'Y' : 'N');
    params.set('j', (navigator as any).javaEnabled?.() ? 'Y' : 'N');
    params.set('wh', `${screen.width}x${screen.height}`);
    params.set('px', String(screen.colorDepth || screen.pixelDepth || ''));
    params.set('js', '1.3');
    params.set('col', 'D0D0CF');
    params.set('t', 'ffffff');
    params.set('p', '24211D');

    this.counterUrl = `https://cnt0.www.uz/counter/collect?${params.toString()}`;
  }

  get email(): string {
    return this.router.url.includes('/tax-free')
      ? 'Taxfree@soliqservis.uz'
      : 'servis@soliq.uz';
  }

  get isTaxFree(): boolean {
    return this.router.url.includes('/tax-free');
  }

  get qrLink(): string {
    return this.isTaxFree
      ? 'https://taplink.cc/taxfreeuzbekistan'
      : 'https://soliqservis.taplink.ws/?from=qr';
  }

  get qrImage(): string {
    return this.isTaxFree
      ? 'https://cdn.soliqservis.uz/service/taxfree/9e9d67d4-c8bc-4488-a468-d8ca7b740f1e.png'
      : 'https://cdn.soliqservis.uz/service/qr-code/abfbbfaf-f109-4288-af1a-3ffa8dd429dd.png';
  }

  get contactInfo() {
    const isTaxFree = this.isTaxFree;
    return {
      phone: isTaxFree ? '+998712023212' : '+998712023282',
      email: isTaxFree ? 'Taxfree@soliqservis.uz' : 'servis@soliq.uz',
      qr: {
        link: isTaxFree
          ? 'https://taplink.cc/taxfreeuzbekistan'
          : 'https://soliqservis.taplink.ws/?from=qr',
        image: isTaxFree
          ? 'https://cdn.soliqservis.uz/service/taxfree/9e9d67d4-c8bc-4488-a468-d8ca7b740f1e.png'
          : 'https://cdn.soliqservis.uz/service/qr-code/abfbbfaf-f109-4288-af1a-3ffa8dd429dd.png',
      },
    };
  }

  get phoneNumber(): string {
    return this.isTaxFree ? '+998712023212' : '+998712023282';
  }
}
