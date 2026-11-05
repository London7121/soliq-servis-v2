import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-equipment',
  imports: [NgFor],
  templateUrl: './equipment.component.html',
  styleUrl: './equipment.component.css',
})
export class EquipmentComponent {
  equipmentCards = [
    {
      title: 'Taxeometr Leica Viva TS 16',
      description:
        'Leica Viva TS 16 servo drayvlarga ega muhandislik robotlashtirilgan umumiy stansiyalari liniyasidir. Viva TS16 barcha zamonaviy aloqa xususiyatlariga, jumladan SD-karta uyasi, USB porti, WLAN va Bluetooth-ga ega.',
      image: 'https://cdn.soliqservis.uz/service/mark1/642ad625-8cc3-40d6-ba53-a4a5d670107f.png',
    },
    {
      title: 'Leica GS18 T GNSS',
      description:
        "Leica GS18 T rover 555 ta kanal bo'yab ma'lumotlarni qabul qilish va qayta ishlash uchun mo'ljallangan. Yaxshilangan signalni qayta ishlash tizimi qiyin sharoitlarda ishlaganda shovqinlarni kamaytiradi.",
      image: 'https://cdn.soliqservis.uz/service/mark2/7dac47af-e7e9-4db3-b32e-db29d900bcb8.png',
    },
    {
      title: 'Dron DJI Matrice M350 RTK',
      description:
        "Ushbu yangi avlod dron platformasi mutlaqo yangi video uzatish tizimi va boshqaruv tajribasi, yanada samarali batareya tizimi va yanada keng qamrovli xavfsizlik xususiyatlari, shuningdek, mustahkam yuk ko'tarish va kengaytirish imkoniyatlariga ega.",
      image: 'https://cdn.soliqservis.uz/service/mark3/aae16bac-215a-47c0-a7b0-8174b18f6fed.png',
    },
    {
      title: 'AutoCAD Civil 3D',
      description:
        "Muhandislik loyihalash dasturi bo'lib, dala o'lchov ma'lumotlari asosida 3D model yaratish, yer ishlari (qazish/to'ldirish) hajmini hisoblash va yo'l hamda infratuzilma loyihalarini ishlab chiqishda ishlatiladi.",
      image: 'https://cdn.soliqservis.uz/service/mark4/bb25a0ea-04b3-458b-9efc-5bcb7111462f.png',
    },
    {
      title: 'Pix4dmapper',
      description:
        "Dron orqali olingan suratlarni qayta ishlovchi dastur bo'lib, ularni aniq 3D model va ortofoto xaritalarga aylantiradi. Marksheyderlikda yer relefini tahlil qilish va hajm hisoblashda qo'llaniladi.",
      image: 'https://cdn.soliqservis.uz/service/mark5/970e48b3-e212-4538-9807-ea3a82d83886.png',
    },
    {
      title: 'GeoniCS',
      description:
        "Geodeziya va topografik chizmalar uchun mo'ljallangan dastur bo'lib, koordinatalar bilan ishlash, yer uchastkalarini rejalash va aniq topografik planlar tayyorlashda qo'llaniladi.",
      image: 'https://cdn.soliqservis.uz/service/mark6/6ad9120d-2833-4dd1-b250-75175ba4673d.png',
    },
  ];

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/services/surveying']);
  }
}
