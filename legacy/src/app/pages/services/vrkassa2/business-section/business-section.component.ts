import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface BusinessCard {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  buttonText: string;
  features: string[];
}

@Component({
  selector: 'app-business-section',
  imports: [NgFor],
  templateUrl: './business-section.component.html',
  styleUrl: './business-section.component.css',
})
export class BusinessSectionComponent {
  constructor(private router: Router) {}

  sectionData = {
    titlePrefix: 'Biz quyidagi bizneslar uchun',
    titleAccent: 'mos kelamiz',
    cards: [
      {
        title: 'Oziq-ovqat',
        description: "Supermarketlar, do'konlar va savdo markazlari uchun",
        image:
          'https://cdn.soliqservis.uz/service/oziqovqat-vr/050f8be7-eccc-4f1f-a038-590e929c278e.png',
        imageAlt: 'Oziq-ovqat do‘koni',
        buttonText: 'Batafsil',
        features: [
          'Inventar boshqaruv',
          'Avtomatik buyurtma',
          'Chegirmalar tizimi',
        ],
      },
      {
        title: "Mebel do'konlari",
        description: 'Mebel savdosi va buyurtmalarni samarali boshqarish uchun',
        image:
          'https://cdn.soliqservis.uz/service/mebel-vr/10a1fd34-a470-41ea-bbc6-8df4130045fb.png',
        imageAlt: 'Mebel do‘koni',
        buttonText: 'Batafsil',
        features: [
          'Buyurtma asosida savdo',
          'Katta hajmli tovarlar',
          "Ko'rgazma zali boshqaruv",
        ],
      },
      {
        title: 'Dorixona',
        description: 'Apteka va tibbiy muassasalar uchun',
        image:
          'https://cdn.soliqservis.uz/service/dorixona/1c1cbd27-5a36-422d-9a03-53d3129e2343.png',
        imageAlt: 'Dorixona',
        buttonText: 'Batafsil',
        features: [
          'Dori bazasi',
          'Retsept nazorati',
          'Muddat nazorati',
          'Tibbiy hisobot',
        ],
      },
      {
        title: 'Elektronika',
        description: "Texnika va gadjetlar savdosini to'liq nazorat qiling",
        image:
          'https://cdn.soliqservis.uz/service/elektronika-vr/7572f916-ccf5-4de3-a452-b9649dab1307.png',
        imageAlt: 'Elektronika do‘koni',
        buttonText: 'Batafsil',
        features: [
          'Aksessuarlar boshqaruvi',
          'Kafolat va servis nazorati',
          'Savdo va foyda analitikasi',
        ],
      },
      {
        title: "Kiyim do'konlari",
        description: 'Moda va kiyim savdo tarmoqlari uchun',
        image:
          'https://cdn.soliqservis.uz/service/kiym-vr/e616575b-e7d4-4bc8-b41b-d1bc2ccabf11.png',
        imageAlt: 'Kiyim do‘koni',
        buttonText: 'Batafsil',
        features: ["O'lchamlar bazasi", 'Mavsum kolleksiyalari', 'Aksiyalar'],
      },
      {
        title: 'Integratsiya',
        description:
          "Yangi biznes yo'nalishlarini o'rganib, kassaga moslab qo'shamiz",
        image:
          'https://cdn.soliqservis.uz/service/integratsiya-vr/b6c74aab-e2a0-4120-a08f-d4a4548a5250.png',
        imageAlt: 'Integratsiya xizmati',
        buttonText: 'Batafsil',
        features: [
          'Har bir biznesga individual sozlash',
          "Maxsus funksiyalarni qo'shish",
          'Ish jarayoniga moslashtirish',
        ],
      },
    ] as BusinessCard[],
  };

  onDetails(card: BusinessCard): void {
    console.log('Selected card:', card.title);
  }

  goBack(): void {
    this.router.navigate(['/services/virtual-cashbox']);
  }

  trackByTitle(index: number, item: BusinessCard): string {
    return item.title;
  }
}
