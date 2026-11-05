import { Component } from '@angular/core';
import { NgFor, NgSwitchCase, NgIf, NgSwitch } from '@angular/common';
import { Router } from '@angular/router';

interface GuideCard {
  type: 'pdf' | 'video';
  badgeText: string;
  title: string;
  description: string;
  buttonText: string;
  downloadUrl?: string;
  previewTitle: string;
  videoUrl?: string;
  posterImage?: string;
}

@Component({
  selector: 'app-guide-section',
  imports: [NgFor, NgSwitchCase, NgIf, NgSwitch],
  templateUrl: './guide-section.component.html',
  styleUrl: './guide-section.component.css',
})
export class GuideSectionComponent {
  activeVideoIndex: number | null = null;
  constructor(private router: Router) {}
  goBack(): void {
    this.router.navigate(['/services/virtual-cashbox']);
  }

  openPdf(url?: string) {
    if (!url) return;
    window.open(url, '_blank');
  }

  sectionVideoData = {
    titlePrefix: 'POS Virtual kassadan foydalanish',
    titleAccent: "yo'riqnoma",
    subtitle:
      'Quyida Pos Virtual Kassa dasturini o‘rnatish bo‘yicha batafsil video qo‘llanma va PDF hujjatini topishingiz mumkin. O‘zingizga qulay formatni tanlang va boshlang.',
    items: [
      {
        type: 'pdf',
        badgeText: "PDF qo'llanma",
        title: "POS Virtual Kassa O'rnatish qo'llanmasi",
        description:
          'To‘liq o‘rnatish qo‘llanmasini PDF shaklda yuklab oling. Hujjatda barcha zarur ma’lumotlar, skrinshotlar va qadam-baqadam ko‘rsatmalar mavjud.',
        buttonText: 'PDF yuklab olish',
        downloadUrl:
          'https://cdn.soliqservis.uz/service/vrkassa-qollanma/2d55fdf4-b761-4995-947a-d1553e5b7d5d.pdf',
        previewTitle: "POS Virtual Kassa O'rnatish qo'llanmasi",
      },
      {
        type: 'video',
        badgeText: "Video qo'llanma",
        title: "POS Virtual Kassa o'rnatish",
        description:
          'Video qo‘llanmada dasturni yuklab olish, o‘rnatish va sozlash bo‘yicha barcha bosqichlar batafsil ko‘rsatilgan.',
        buttonText: 'Videoni yuklab olish',
        downloadUrl:
          'https://cdn.soliqservis.uz/service/vrkassa-q/150fb59e-df87-4adb-a4cf-dc092f600ffd.mp4',
        videoUrl:
          'https://cdn.soliqservis.uz/service/vrkassa-q/150fb59e-df87-4adb-a4cf-dc092f600ffd.mp4',
        posterImage:
          'https://cdn.soliqservis.uz/service/posvk/ad7bbc55-212d-469d-8434-c2a7e30d41a2.png',
        previewTitle: "POS Virtual Kassa o'rnatish",
      },
    ] as GuideCard[],
  };

  trackByTypeVideo(index: number, item: GuideCard): string {
    return `${item.type}-${index}`;
  }
  playVideo(index: number): void {
    this.activeVideoIndex = index;
  }
  stopVideo(): void {
    this.activeVideoIndex = null;
  }
}
