import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface DownloadItem {
  title: string;
  subtitle: string;
  fileName: string;
  fileSize: string;
  disabled: boolean;
  downloadUrl: string;
}

@Component({
  selector: 'app-download-section',
  imports: [NgFor],
  templateUrl: './download-section.component.html',
  styleUrl: './download-section.component.css',
})
export class DownloadSectionComponent {
  constructor(private router: Router) {}
  goBack(): void {
    this.router.navigate(['/services/virtual-cashbox']);
  }
  sectionDownloadData = {
    titlePrefix: 'Pos Virtual Kassa dasturini',
    titleAccent: 'yuklab olish',
    subtitle: 'Kompyuteringizga mos versiyani tanlang',
    downloadText: 'Yuklab olish',
    items: [
      {
        title: 'Barcha Windows versiyalarda ishlaydi (10 / 11)',
        subtitle: '3-Fiskal modul 32/64-bit',
        fileName: 'POSVK-Installer-FMv3(x86)-1.5.5.exe',
        fileSize: '297.1 MB',
        disabled: false,
        downloadUrl:
          'https://pub-4e974b7c7d914a5f849907f4e8905290.r2.dev/POSVK-Installer-FMv3-1.5.5.exe',
      },
      {
        title: 'Eski Windows versiyalarda ishlaydi (7 / 8)',
        subtitle: '3-Fiskal modul 32-bit',
        fileName: 'POSVK-Installer-FMv3-1.5.5.exe',
        fileSize: '281.39 MB',
        disabled: false,
        downloadUrl:
          'https://pub-4e974b7c7d914a5f849907f4e8905290.r2.dev/POSVK-Installer-FMv3(x86)-1.5.5.exe',
      },
      {
        title: 'Fiskal modul driver',
        subtitle: '3-Fiskal modul driver',
        fileName: 'Setup-FiscalDriveAP-v8.45-win-7-10.exe',
        fileSize: '7.35 MB',
        disabled: false,
        downloadUrl: 'https://pub-4e974b7c7d914a5f849907f4e8905290.r2.dev/Setup-FiscalDriveAPI-v8.45-Win7-10.exe',
      },
    ] as DownloadItem[],
  };

  trackByTitleDownload(index: number, item: DownloadItem): string {
    return item.title;
  }
}
