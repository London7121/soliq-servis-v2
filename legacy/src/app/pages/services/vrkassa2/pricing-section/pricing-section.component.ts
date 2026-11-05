import { NgClass, NgSwitch, NgSwitchCase, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface PricingCard {
  type: 'trial' | 'subscription' | 'module';
  title: string;
  price: string;
  description: string;
}

@Component({
  selector: 'app-pricing-section',
  imports: [NgClass, NgSwitch, NgSwitchCase, NgFor],
  templateUrl: './pricing-section.component.html',
  styleUrl: './pricing-section.component.css',
})
export class PricingSectionComponent {
  constructor(private router: Router) {}
  goBack(): void {
    this.router.navigate(['/services/virtual-cashbox']);
  }

  sectionPricingData = {
    titlePrefix: "To'lovlar va",
    titleAccent: 'bepul foydalanish',
    subtitle: 'Moslashuvchan tarif va 1 oylik bepul sinov imkoniyati',
    cards: [
      {
        type: 'trial',
        title: 'Bepul foydalanish',
        price: '1 oy',
        description: "Pos Virtual kassani 1 oy bepul sinab ko'ring",
      },
      {
        type: 'subscription',
        title: "Abonent to'lovi",
        price: '100 000 so‘m / oy',
        description: "Tizimdan doimiy foydalanish uchun oylik to'lov",
      },
      {
        type: 'module',
        title: 'Fiskal modul',
        price: '412 000 so‘m / yil',
        description: 'Fiskal moduldan foydalanish uchun yillik to‘lov',
      },
    ] as PricingCard[],
  };

  trackByTypePricing(index: number, item: PricingCard): string {
    return item.type;
  }
}
