import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { Card } from 'primeng/card';

export interface VideoItem {
  title: string;
  description?: string;
  url: string;
  type: 'youtube' | 'mp4';
}

@Component({
  selector: 'app-open-data-video',
  standalone: true,
  imports: [TranslateModule, NgIf, NgFor],
  templateUrl: './video.component.html',
  styleUrl: './video.component.css',
})
export class OpenDataVideoComponent {
  videos: VideoItem[] = [
    {
      title:
        '📢 Yangi tadbirkorlar uchun muhim yangilik!',
      url: 'https://cdn.soliqservis.uz/service/video-news/7aad0d2d-bbe8-456d-b12a-18afde5d2d2c.mp4',
      type: 'mp4',
    },
    {
      title:
        'Elektron raqamli imzo kalit sertifikatini qanday olish mumkun?',
      url: 'https://cdn.soliqservis.uz/service/elektron/5515afbf-a266-45d9-b789-f56475022f4a.mp4',
      type: 'mp4',
    },
    {
      title:
        "Jismoniy shaxslardan olinadigan yer solig'i bo'yicha pensionerlar va yolg'iz pensionerlarga imtiyozlar mavjudmi?",
      url: "https://cdn.soliqservis.uz/service/jismoniy/ddb88b58-4c70-44fa-a1f6-b992f812ba7b.mp4",
      type: 'mp4',
    },
    {
      title:
        'QQS summasini tekshiruvlarsiz tezlashtirilgan tarzda qaytarish tartibi qaysi tadbirkorlik subyektlariga yoki ularning rahbarlariga tatbiq etilmaydi?',
      url: 'https://cdn.soliqservis.uz/service/savol-1/ee35af06-bd9c-4874-89ea-b789992cc6cc.mp4',
      type: 'mp4',
    },
    {
      title: '“Tax Free” tizimi faoliyati 11 ta viloyatda yo‘lga qo‘yildi.',
      description:
        'Mazkur yangilik sayyohlar uchun yanada qulay sharoit yaratishi va mamlakatimizning turizm salohiyatini oshirishiga xizmat qilishi bilan ahamiyatli.',
      url: 'https://cdn.soliqservis.uz/service/viloyatda/c5f80540-1142-4a53-993a-0cdc656c3a66.mp4',
      type: 'mp4',
    },
    {
      title:
        "2026-yil 1-yanvardan boshlab qanday holatlarda import qilingan oziq-ovqat mahsulotlarining qoldiqda bo'lishi sayyor soliq tekshiruvini o'tkazish uchun asos bo'ladi?",
      url: 'https://cdn.soliqservis.uz/service/savol-2/b1032fae-4823-47b0-80b3-cf492742d852.mp4',
      type: 'mp4',
    },
    {
      title: 'Oylik ish haqi haqida ma’lumotni qanday bilish mumkin?',
      url: 'https://cdn.soliqservis.uz/service/ish-haqi/13971f4e-5fd7-4996-9c25-077d4ae636d1.mp4',
      type: 'mp4',
    },
    {
      title:
        "Savdo va xizmat ko'rsatuvchi YaTT hamda o'zini o'zi band qilgan shaxslar tomonidan elektron to'lovlarni qabul qilish uchun yagona QR-kod qachondan boshlab joriy etiladi?",
      url: 'https://cdn.soliqservis.uz/service/savol-3/17247d22-151a-46e5-9309-44ca198fb2a7.mp4',
      type: 'mp4',
    },
    {
      title: ' Ijtimoiy soliqdan keshbekni qanday qaytarish mumkin?',
      url: 'https://cdn.soliqservis.uz/service/keshbek_video/27ab9255-5c7a-46c7-a303-c1e718a95fc2.mp4',
      type: 'mp4',
    },
    {
      title:
        'Soliq tizimi hamda zaruriy hujjatlarni rasmiylashtirishga oid savollar bilan qayerga murojat qilishni bilmayapsizmi?',
      url: 'https://cdn.soliqservis.uz/service/SoliqTizimiHamdaZaruriyHujjatlarniRasmiylashtirish/8cd2422d-15bc-4abc-bab1-c1d926e8a89e.MP4',
      type: 'mp4',
    },
    {
      title: 'VR-kassa - Soliq Servis',
      url: 'https://cdn.soliqservis.uz/service/videos/6a3f6b6a-fa0f-487d-8923-4d4d86acb6a6.mp4',
      type: 'mp4',
    },
    {
      title: 'Quyoshli xonadon — dasturi qanday ishlaydi ?',
      url: 'https://cdn.soliqservis.uz/service/uploads/8464ced2-b75f-473a-8927-9b0ce2de9732.mp4',
      type: 'mp4',
    },
    {
      title: 'Ijtimoiy keshbek?',
      url: 'https://cdn.soliqservis.uz/service/videos/95af8eee-845a-45bf-8c6a-4cd06e957dbb.mp4',
      type: 'mp4',
    },
    {
      title:
        "Rezidentlik faktini rasmiy tasdiqlab beruvchi hujjat qanday tartibda to'ldiriladi ?",
      url: 'https://cdn.soliqservis.uz/service/videos/44c16132-5c23-4752-a948-454d031fbc48.mp4',
      type: 'mp4',
    },
    {
      title: 'TaxFree xizmati',
      url: 'https://cdn.soliqservis.uz/service/videos/453d0516-b324-4596-a5f4-45d597a3d508.mp4',
      type: 'mp4',
    },
    {
      title: 'TaxFree — asosiy video',
      url: 'https://cdn.soliqservis.uz/service/videos/61ac00b9-e175-4658-b03d-2856057dcf2b.mp4',
      type: 'mp4',
    },
    {
      title: 'Yordam va qo‘llanma',
      url: 'https://cdn.soliqservis.uz/service/videos/91e35613-64be-4d7b-b07a-a2429bd87464.mp4',
      type: 'mp4',
    },
    {
      title: 'Soliq Servis –  Call-markaz xizmati',
      url: 'https://api.soliq-servis.uz/wp-content/uploads/2025/04/video-1.mp4',
      type: 'mp4',
    },
    {
      title: 'SoliqServis — Soliq va hisobotlar',
      url: 'https://www.youtube.com/watch?v=l0QG5Du_iEE',
      type: 'youtube',
    },
  ];

  getYoutubeThumb(url: string): string {
    const id = url.split('v=')[1];
    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  }
}
