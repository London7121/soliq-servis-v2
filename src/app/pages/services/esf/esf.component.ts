import { NgFor, NgIf, NgStyle } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-esf',
  standalone: true,
  imports: [TranslateModule, NgFor, NgIf, NgStyle, DialogModule],
  templateUrl: './esf.component.html',
  styleUrls: ['./esf.component.css']
})
export class EsfComponent {

  previewVisible = false;
  previewImage = '';

  openImage(img: string) {
    this.previewImage = img;
    this.previewVisible = true;
  }

  @ViewChild('track', { static: false }) track!: ElementRef<HTMLElement>;
  @ViewChild('nextBtn', { static: false }) nextBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('prevBtn', { static: false }) prevBtn!: ElementRef<HTMLButtonElement>;

  currentIndex = 0;
  autoplayInterval: any;

  ngAfterViewInit(): void {
    const trackEl = this.track.nativeElement;
    const slides = trackEl.children.length;

    const updateSlide = () => {
      trackEl.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    };

    // NEXT
    this.nextBtn.nativeElement.addEventListener("click", () => {
      this.currentIndex = (this.currentIndex + 1) % slides;
      updateSlide();
      this.resetAutoplay();
    });

    // PREV
    this.prevBtn.nativeElement.addEventListener("click", () => {
      this.currentIndex = (this.currentIndex - 1 + slides) % slides;
      updateSlide();
      this.resetAutoplay();
    });

    // AUTOPLAY START
    this.autoplayInterval = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % slides;
      updateSlide();
    }, 3000);
  }

  resetAutoplay() {
    clearInterval(this.autoplayInterval);
    this.autoplayInterval = setInterval(() => {
      const slides = this.track.nativeElement.children.length;
      this.currentIndex = (this.currentIndex + 1) % slides;
      this.track.nativeElement.style.transform =
        `translateX(-${this.currentIndex * 100}%)`;
    }, 2400);
  }

  openSite(url: string = "https://new.soliqservis.uz/") {
    window.open(url, '_blank');
  }

  documentsList = [
    { title: 'ESF.DOCS.INVOICE', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.POWER_OF_ATTORNEY', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', opacity: '0.7', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.POWER_OF_ATTORNEY_2', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', opacity: '0.7', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.CONTRACT', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.TTY2', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.ACT', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.RECONCILIATION_ACT', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.FREE_FORM', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.INVOICE_REFERENCE', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.CALCULATION_TABLE', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.TRANSFER_ACCEPTANCE_ACT', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.CONSIGNMENT_NOTE', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.CONSTRUCTION_WORK_ACT', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.LETTER', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' },
    { title: 'ESF.DOCS.COMBINED_EHF_TTY', icon: 'assets/icons/docs-file-svgrepo-com.svg', style: { width: '30px', height: '30px', objectFit: 'contain', marginBottom: '12px' }, class: 'esf-card' }
  ];

  featuresList = [
    {
      icon: "assets/icons/docs-file-svgrepo-com.svg",
      title: "ESF.FEATURES.EXCEL",
      class: "esf-feature"
    },
    {
      icon: "assets/icons/feature/users-svgrepo-com.svg",
      title: "ESF.FEATURES.SECURE",
      class: "esf-feature"
    },
    {
      icon: "assets/icons/feature/lightning-01-svgrepo-com.svg",
      title: "ESF.FEATURES.CONTROL",
      class: "esf-feature"
    },
    {
      icon: "assets/icons/feature/shield-svgrepo-com.svg",
      title: "ESF.FEATURES.SUPPORT",
      class: "esf-feature"
    },
    {
      icon: "assets/icons/feature/users-svgrepo-com.svg",
      title: "ESF.FEATURES.SEND_RECEIVE",
      class: "esf-feature"
    },
    {
      icon: "assets/icons/feature/check-circle-svgrepo-com.svg",
      title: "ESF.FEATURES.FILIAL",
      class: "esf-feature"
    },
    {
      icon: "assets/icons/feature/setting-svgrepo-com.svg",
      title: "ESF.FEATURES.DOCS",
      class: "esf-feature"
    }
  ];

  /** Oyiga yuborilgan hujjatlar soniga qarab bitta hujjat narxi (so'm); 0 — bepul */
  pricingTiers = [
    { from: '1', to: '10', price: 0 },
    { from: '11', to: '100', price: 600 },
    { from: '101', to: '1 000', price: 550 },
    { from: '1 001', to: '10 000', price: 400 },
    { from: '10 000', to: null, price: 350 },
  ];

  /** Narx chizig'ining uzunligi eng qimmat pog'onaga nisbatan (%) */
  tierBar(price: number): number {
    const max = Math.max(...this.pricingTiers.map((t) => t.price));
    return max ? Math.round((price / max) * 100) : 0;
  }

  contactCards = [
    {
      type: 'phone',
      label: 'CONTACTS.PHONE',
      value: '1198',
      icon: 'assets/images/icons/phone-svgrepo-com.svg',
      link: 'tel:1198',
      external: false
    },
    {
      type: 'tg_channel',
      label: 'CONTACTS.TG_CHANNEL',
      value: '@soliqservis',
      icon: 'assets/images/icons/telegram-logo-thin-svgrepo-com.svg',
      link: 'https://t.me/soliqservis',
      external: true
    },
    {
      type: 'tg_chat',
      label: 'CONTACTS.TG_CHAT',
      value: '@soliqservisnew',
      icon: 'assets/images/icons/telegram-plane-svgrepo-com.svg',
      link: 'https://t.me/soliqservisnew',
      external: true
    },
    {
      type: 'website',
      label: 'CONTACTS.WEBSITE',
      value: 'new.soliqservis.uz',
      icon: 'assets/images/icons/web-svgrepo-com.svg',
      link: 'https://new.soliqservis.uz',
      external: true
    }
  ];

  stepsCards = [
    {
      step: 1,
      img: 'assets/images/ehf/1.png',
      text: 'ESF.STEPS.STEP1'
    },
    {
      step: 2,
      img: 'assets/images/ehf/2.png',
      text: 'ESF.STEPS.STEP2'
    },
    {
      step: 3,
      img: 'assets/images/ehf/3.png',
      text: 'ESF.STEPS.STEP3'
    },
    {
      step: 4,
      img: 'assets/images/ehf/4.png',
      text: 'ESF.STEPS.STEP4'
    },
    {
      step: 5,
      img: 'assets/images/ehf/5.png',
      text: 'ESF.STEPS.STEP5'
    }
  ];

}


