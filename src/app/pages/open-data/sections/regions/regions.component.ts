import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { NbIconModule } from '@nebular/theme';

interface Region {
  key: string;
  img: string;
}

@Component({
  selector: 'app-open-data-regions',
  standalone: true,
  imports: [CommonModule, TranslateModule, NbIconModule],
  templateUrl: './regions.component.html',
  styleUrl: './regions.component.css'
})
export class OpenDataRegionsComponent {
  openedAccordion: string | null = null;

  readonly regions: Region[] = [
    { key: 'P1', img: 'assets/images/viloyat/davron.jpg' },
    // { key: 'P2', img: 'https://api.soliq-servis.uz/wp-content/uploads/2023/08/jasur-kopi.jpg' },
    { key: 'P3', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    { key: 'P4', img: 'assets/images/viloyat/p3.jpg' },
    { key: 'P6', img: 'assets/images/viloyat/p6.jpg' },
    { key: 'P7', img: 'assets/images/viloyat/p7.webp' },
    { key: 'P8', img: 'https://cdn.soliqservis.uz/service/murod/2e23252e-f4f8-4742-b9e3-9e253637b38e.jpg' },
    // { key: 'P8', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    { key: 'P9', img: 'assets/images/viloyat/p9.webp' },
    { key: 'P10', img: 'assets/images/viloyat/p10.jpg' },
    { key: 'P11', img: 'assets/images/viloyat/p11.jpg' },
    { key: 'P12', img: 'assets/images/viloyat/p12.jpg' },
    { key: 'P13', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    { key: 'P14', img: 'assets/images/viloyat/p14.jpg' },
    { key: 'P15', img: 'https://cdn.soliqservis.uz/service/jahon-mirzo/b9e7cddf-0d67-4903-8e5f-8254db108f38.jpg' },
    // { key: 'P15', img: 'assets/images/viloyat/p15.jpg' },
    { key: 'P16', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
  ];

  toggleAccordion(key: string, el: HTMLElement): void {
    const isOpening = this.openedAccordion !== key;

    this.openedAccordion = isOpening ? key : null;

    if (isOpening) {
      setTimeout(() => {
        const rect = el.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // Pastga chiqib ketgan bo'lsa
        if (rect.bottom > viewportHeight) {
          window.scrollBy({
            top: rect.bottom - viewportHeight + 20,
            behavior: 'smooth'
          });
        }

        // Yuqoriga chiqib ketgan bo'lsa
        if (rect.top < 0) {
          window.scrollBy({
            top: rect.top - 20,
            behavior: 'smooth' 
          });
        }
      }, 120);
    }
  }


  isOpen(key: string): boolean {
    return this.openedAccordion === key;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(ev: KeyboardEvent): void {
    if (ev.key === 'Escape') {
      this.openedAccordion = null;
    }
  }
}

