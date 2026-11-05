import { Component, Renderer2, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { NbIconModule } from '@nebular/theme';
import { Dialog } from 'primeng/dialog';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-open-data-hq',
  standalone: true,
  imports: [CommonModule, TranslateModule, NbIconModule, Dialog, Button],
  templateUrl: './hq.component.html',
  styleUrl: './hq.component.css',
})
export class OpenDataHqComponent {
  modalOpen = false;
  modalData: { key: string; img: string } | null = null;

  activePerson: any = null;

  openModal(person: any) {
    this.modalOpen = true;
    this.activePerson = person;
  }

  constructor(private renderer: Renderer2) {}

  closeModal(): void {
    this.modalOpen = false;
    this.modalData = null;
    this.renderer.removeClass(document.body, 'modal-open');
  }

  @HostListener('document:keydown', ['$event'])
  onKey(ev: KeyboardEvent) {
    if (this.modalOpen && ev.key === 'Escape') this.closeModal();
  }

  // Tartib: rahbariyat tasdiqlagan ro'yxat (2026-10-26). Ism va lavozim — i18n HQ.<key>.
  people = [
    // 1. Qo‘chqarov Dilmurod
    { key: 'P25', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 2. Kodirov Ulug‘bek
    { key: 'P17', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 3. Raxmatullayev Shuxrat
    { key: 'P8', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 4. Asadov Shuxrat
    { key: 'P14', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 5. Saydaliyev Fazliddin
    { key: 'P19', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 6. To‘rayev Ibrat
    { key: 'P6', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 7. Turg‘unzoda Mohichehra
    { key: 'P5', img: 'https://cdn.soliqservis.uz/service/yurist-ideal-rasm/cdeb45e1-004b-445d-83ca-5fa81f84e760.jpg' },
    // 8. Turisbekova Madinabonu
    { key: 'P2', img: 'https://cdn.soliqservis.uz/service/madina/9a652bdf-22c3-4a06-85d9-e682da09c9fa.jpg' },
    // 9. Tulayev Mirmaxmud
    { key: 'P9', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 10. Kabilova Shoista
    { key: 'P16', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 11. Marksheyderlik xizmati bo‘lim boshlig‘i — vakant
    { key: 'P13', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 12. Atakulov Asliddin
    { key: 'P21', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 13. Sultonov Jamshid
    { key: 'P20', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 14. Toshpulatov Akmal
    { key: 'P1', img: 'https://cdn.soliqservis.uz/service/akmal/4c442ba4-adb1-41b2-b531-b66ddddd8aab.JPG' },
    // 15. Sultonov Raxmatilla
    { key: 'P4', img: 'https://cdn.soliqservis.uz/service/raxmatilla/bc3627c5-532e-43a5-9672-2435de346f65.JPG' },
    // 16. Ismanov Farrux
    { key: 'P11', img: 'assets/images/viloyat/p15.jpg' },
    // 17. Saidov Olimjon
    { key: 'P22', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 18. Rahmatullayev Umidjon
    { key: 'P26', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 19. Maxmudov Abduqahhor
    { key: 'P27', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 20. Xolmurodov Azamat
    { key: 'P7', img: 'https://cdn.soliqservis.uz/service/azamat/e9f3a822-c898-4051-8edc-0fbaf00a5283.JPG' },
    // 21. Xasanov Xojiakbar
    { key: 'P18', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
    // 22. Xo‘janazarov Mehron
    { key: 'P15', img: 'https://i.pinimg.com/736x/9f/35/00/9f3500cd9b6727a0e63ac2f36ca51ce5.jpg' },
  ];
}
