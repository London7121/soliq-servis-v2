import { FormBuilder, FormsModule, Validators } from '@angular/forms';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { FloatLabelModule } from 'primeng/floatlabel';
import { TranslateModule } from '@ngx-translate/core';
import { Button, ButtonModule } from 'primeng/button';
import { ReactiveFormsModule } from '@angular/forms';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { Component, OnInit } from '@angular/core';
import { TextareaModule } from 'primeng/textarea';
import { Card, CardModule } from 'primeng/card';
import { RouterLink } from "@angular/router";
import { MessageService } from 'primeng/api';
import { Carousel } from 'primeng/carousel';
import { ToastModule } from 'primeng/toast';
import { Divider } from 'primeng/divider';
import { Message } from 'primeng/message';
import { Image } from "primeng/image";
import { Tag } from 'primeng/tag';

type Lang = 'uz' | 'ru' | 'en';

type I18nText = {
  uz: string;
  ru: string;
  en: string;
};

interface Announcement {
  id: number;
  title: I18nText;
  subtitle?: I18nText;
  description?: I18nText;
  image?: string;
  date: string;
}

@Component({
  selector: 'app-taxfree-main',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    Carousel,
    Card,
    Tag,
    Divider,
    TranslateModule,
    Button,
    FormsModule,
    DatePipe,
    CardModule,
    InputTextModule,
    ButtonModule,
    ReactiveFormsModule,
    TextareaModule,
    InputMaskModule,
    FloatLabelModule,
    Message,
    ToastModule,
    RouterLink,
    Image
],
  providers: [MessageService],
  templateUrl: './taxfree-main.component.html',
  styleUrls: ['./taxfree-main.component.css'],
})
export class TaxfreeMainComponent implements OnInit {
  highlights: any[] = [];
  loading = true;
  selectedAnnouncement: Announcement | null = null;
  detailsDialogVisible = false;

  contactForm;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      message: ['', Validators.required],
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  hasError(control: string) {
    const c = this.contactForm.get(control);
    return c?.invalid && c?.touched;
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }


    this.messageService.add({
      severity: 'success',
      // summary: 'Muvaffaqiyat',
      detail: 'Ma’lumotlar yuborildi',
      life: 3000,
    });

    this.contactForm.reset();
  }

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

  servicesAll = [
    // {
    //   title: 'Tax Free 1',
    //   subtitle: 'For online service providers',
    //   icon: 'pi pi-shopping-cart',
    //   route:"/services/tax-free-main/tax-free"
    // },
    {
      title: 'Tax Free',
      subtitle: 'For Overseas Business',
      icon: 'pi pi-map-marker',
      route:"https://taxfree.soliq.uz/"
    },
    {
      title: 'Tax residency',
      subtitle: 'Obtain a Certificate',
      icon: 'pi pi-id-card',
      route:"/services/residency-certificate"
    },
  ];

  events = [
    {
      type: 'International forum',
      title: 'Tax ecosystem: people and technology',
      place: 'Moscow',
      date: 'April 27–28, 2023',
    },
    {
      type: 'Summit',
      title: 'Russia-Africa Economic and Humanitarian Forum',
      place: 'St. Petersburg',
      date: 'July 27–28, 2023',
    },
  ];

  highlightsAll = [
    {
      image:
        'https://cdn.soliqservis.uz/service/taxfree/2f273fe4-523d-4985-b889-f335f15c57f2.png',
      date: new Date('2026-02-12'),
      title: {
        uz: 'Россия ва БАА ўртасида солиқ маъмурияти бўйича меморандум имзоланди',
        ru: 'Подписан меморандум между Россией и ОАЭ',
        en: 'Nearly 6 Billion UZS VAT returned to Foreign Citizens in 2025',
      },
      // subtitle: {
      //   uz: 'Техник ҳамкорлик',
      //   ru: 'Техническое сотрудничество',
      //   en: 'Technical cooperation',
      // },
      // description: {
      //   uz: 'Солиқ соҳасидаги рақамли ҳамкорликни кучайтириш...',
      //   ru: 'Усиление цифрового сотрудничества...',
      //   en: 'Strengthening digital tax cooperation...',
      // },
      // type: 'news',
    },
    {
      image:
        'https://cdn.soliqservis.uz/service/taxfree/2f273fe4-523d-4985-b889-f335f15c57f2.png',
      date: new Date('2026-02-12'),
      title: {
        uz: 'Россия ва БАА ўртасида солиқ маъмурияти бўйича меморандум имзоланди',
        ru: 'Подписан меморандум между Россией и ОАЭ',
        en: 'Nearly 6 Billion UZS VAT returned to Foreign Citizens in 2025',
      },
      // subtitle: {
      //   uz: 'Техник ҳамкорлик',
      //   ru: 'Техническое сотрудничество',
      //   en: 'Technical cooperation',
      // },
      // description: {
      //   uz: 'Солиқ соҳасидаги рақамли ҳамкорликни кучайтириш...',
      //   ru: 'Усиление цифрового сотрудничества...',
      //   en: 'Strengthening digital tax cooperation...',
      // },
      // type: 'news',
    },
    {
      image:
        'https://cdn.soliqservis.uz/service/taxfree/2f273fe4-523d-4985-b889-f335f15c57f2.png',
      date: new Date('2026-02-12'),
      title: {
        uz: 'Россия ва БАА ўртасида солиқ маъмурияти бўйича меморандум имзоланди',
        ru: 'Подписан меморандум между Россией и ОАЭ',
        en: 'Nearly 6 Billion UZS VAT returned to Foreign Citizens in 2025',
      },
      // subtitle: {
      //   uz: 'Техник ҳамкорлик',
      //   ru: 'Техническое сотрудничество',
      //   en: 'Technical cooperation',
      // },
      // description: {
      //   uz: 'Солиқ соҳасидаги рақамли ҳамкорликни кучайтириш...',
      //   ru: 'Усиление цифрового сотрудничества...',
      //   en: 'Strengthening digital tax cooperation...',
      // },
      // type: 'news',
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

  openDetails(a: Announcement) {
    this.selectedAnnouncement = a;
    this.detailsDialogVisible = true;
  }
}
