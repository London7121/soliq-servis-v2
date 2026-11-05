import { Component } from '@angular/core';
import { Carousel } from 'primeng/carousel';
import { Card } from 'primeng/card';
import { Image } from 'primeng/image';
import { Tag } from 'primeng/tag';
// import { Divider } from 'primeng/divider';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgIf } from '@angular/common';
import { HomeBtnComponent } from "../../components/home-btn/home-btn.component";

@Component({
  selector: 'app-updates',
  imports: [Carousel, Card, Image, Tag, FormsModule, DatePipe, NgIf, HomeBtnComponent],
  templateUrl: './updates.component.html',
  styleUrls: ['./updates.component.css'],
})
export class UpdatesComponent {
  highlights: any[] = [];
  loading = true;

  responsiveOptions = [
    {
      breakpoint: '3000px',
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: '1400px',
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: '1199px',
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: '767px',
      numVisible: 2,
      numScroll: 1,
    },
    {
      breakpoint: '575px',
      numVisible: 1,
      numScroll: 1,
    },
  ];

  highlightsAll = [
    {
      image:
        'https://cdn.soliqservis.uz/service/taxf1/5fe9987b-4a86-4661-afb4-632491e5ecec.jpg',
      date: new Date('2026-02-12'),
      title: {
        uz: '6 Billion UZS Returned in 2025',
        ru: '6 Billion UZS Returned in 2025',
        en: '6 Billion UZS Returned in 2025',
      },
      description: {
        uz: 'A massive milestone for tourism: over 6 billion UZS has already been returned to international visitors this year.',
        ru: 'A massive milestone for tourism: over 6 billion UZS has already been returned to international visitors this year.',
        en: 'A massive milestone for tourism: over 6 billion UZS has already been returned to international visitors this year.',
      },
    },
    {
      image:
        'https://cdn.soliqservis.uz/service/taxf2/8c9a3e94-47ac-4873-bddc-88fb35d404e1.png',
      date: new Date('2026-02-12'),
      title: {
        uz: 'Get Tax Free in Cash',
        ru: 'Get Tax Free in Cash',
        en: 'Get Tax Free in Cash',
      },
      description: {
        uz: 'Starting April 1st, you can choose instant cash payouts at our airport counters for maximum convenience.',
        ru: 'Starting April 1st, you can choose instant cash payouts at our airport counters for maximum convenience.',
        en: 'Starting April 1st, you can choose instant cash payouts at our airport counters for maximum convenience.',
      },
    },
    {
      image:
        'https://cdn.soliqservis.uz/service/taxf3new/0f4469ba-d459-4a8b-993a-7e830450e320.png',
      date: new Date('2026-02-12'),
      title: {
        uz: 'Tax Refund for All Goods Except Food',
        ru: 'Tax Refund for All Goods Except Food',
        en: 'Tax Refund for All Goods Except Food',
      },
      description: {
        uz: 'We are expanding our service. From April 1st, almost all purchases except food items are eligible for a 90% of 12% VAT refund.',
        ru: 'We are expanding our service. From April 1st, almost all purchases except food items are eligible for a 90% of 12% VAT refund.',
        en: 'We are expanding our service. From April 1st, almost all purchases except food items are eligible for a 90% of 12% VAT refund.',
      },
    },
  ];

  ngOnInit(): void {
    this.getHighlights().then((data) => {
      setTimeout(() => {
        this.highlights = data;
        this.loading = false;
      }, 800);
    });
  }

  getHighlights(): Promise<any[]> {
    return Promise.resolve(this.highlightsAll);
  }
}
