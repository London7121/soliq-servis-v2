import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { Tag } from 'primeng/tag';
import { Dialog } from 'primeng/dialog';
import { Button } from 'primeng/button';
import { Divider } from 'primeng/divider';

@Component({
  selector: 'app-specialists',
  imports: [NgFor, Tag, NgIf, Dialog, Button, Divider],
  templateUrl: './specialists.component.html',
  styleUrl: './specialists.component.css',
})
export class SpecialistsComponent {
  displayDialog = false;
  selectedSpecialist: any = null;

  specialists = [
    {
      fullName: "Abdusalimov Rahmatillo Xamzajon o'g'li",
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '10 yil tajriba',
      education:
        'Farg‘ona politexnika instituti (geodeziya, kartografiya va kadastr)',
      workExperience:
        "“AVTOYO'L LOYIHA” MCHJ texnik, O‘zbekiston Respublikasi Davlat Geologiya va Mineral resurslar qo‘mitasi huzuridagi kon-geologiya faoliyatini nazorat qilish inspeksiyasi bosh mutaxassisi, “GEODETIC ENGINEERS” MCHJda geodesist",
      phone: '787',
      centrall_phone: '+99871 202 32 82',
      regions: ["Farg'ona", 'Andijon', 'Namangan'],
      image:
        'https://cdn.soliqservis.uz/service/rahmatillo/e6542427-5700-4cbc-ae8c-55b867470b70.jpg',
      // 'https://cdn.soliqservis.uz/service/rahmatilla/507a86bd-44fa-4138-bcb0-9d21e5d3b6a6.png',
    },
    {
      fullName: "Ashurov Ikrom Royim o'g'li",
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '10 yil tajriba',
      education:
        'Oʻzbekiston Milliy universiteti (geodeziya, kartografiya va kadastr)',
      workExperience:
        'PU ENTER ENGINEERING PTE.LTD Gazli Geodezist, ”GEOID” MChJ Topografik-geodezik va marksheyderlik ishlarda o‘lchovchi',
      phone: '663',
      centrall_phone: '+99871 202 32 82',
      regions: ['Jizzax', 'Samarqand'],
      image:
        'https://cdn.soliqservis.uz/service/ikrom/9f7bf862-510c-43c4-b270-40f9898b3ea4.jpg',
      // 'https://cdn.soliqservis.uz/service/ikrom/c04f5c40-5bef-4583-ad0e-453f42f7b56d.png',
    },
    {
      fullName: "Qahhorov Sardorbek Karim o'g'li",
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '10 yil tajriba',
      education:
        'Samarqand davlat arxitektura-qurilish instituti (geodeziya, kartografiya va kadastr)',
      workExperience:
        '“MUQADDAS ZAMIN SERVIS” MChJ Geodezist, “QISHLOQQURILISHLOYIHA” MChJ Texnik-topograf, “AZIM MAROQAND EKSPEDITSIYA” MChJ Muhandis-geodezist, YASHILLOYIHA LOYIHALASH INSTITUTI” DM Yetakchi mutaxassis',
      phone: '606',
      centrall_phone: '+99871 202 32 82',
      regions: ['Toshkent sh.', 'Toshkent v.', 'Sirdaryo'],
      image:
        'https://cdn.soliqservis.uz/service/sardor/a70272bc-c281-4c61-8f04-a18dc0f833af.jpg',
      // 'https://cdn.soliqservis.uz/service/sardor/751e9313-319c-4b1a-8c24-b0b625f65a94.png',
    },
    {
      fullName: "Avg'anov Abdulla Yusupovich",
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '8 yil tajriba',
      education:
        '2019 yili Samarqand davlat arxitektura-qurilish instituti (geodeziya, kartografiya va kadastr)',
      workExperience:
        '“Geologiya va geodeziya xizmati” davlat korxonasi O‘zbekiston Respublikasi Davlat geologiya qo‘mitasida muhandis geodeziyachi, “NEOFOS” MCHJda hududiy Marksheyder',
      phone: '663',
      centrall_phone: '+99871 202 32 82',
      regions: ['Jizzax', 'Samarqand'],
      image:
        'https://cdn.soliqservis.uz/service/abdulla/304dc77f-a9cb-4338-92a0-9e1f8e63b4ff.jpg',
      // 'https://cdn.soliqservis.uz/service/abdulla/94817f31-be1e-4946-bfa0-65d145c5e879.png',
    },
    {
      fullName: "Xasanboyev Obidjon Xolibullo o'g'li",
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '8 yil tajriba',
      education:
        'Islom Karimov nomidagi Toshkent davlat texnika universiteti (konchilik elektromexanikasi)',
      workExperience: `"Navoiy maxsus Burg'ulash" MChJ Elektrburg'ilashda Quduqlarni eksplutatsiya va qidiruv maqsadlarida burg'ilash burg'ilovchi yordamchi, AJ "Quvasoysement"da geolog, AJ "Qizilqumsement" 8-razryad uchastkasi marksheyderi`,
      phone: '787',
      centrall_phone: '+99871 202 32 82',
      regions: ["Farg'ona", 'Andijon', 'Namangan'],
      image:
        // 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
      'https://cdn.soliqservis.uz/service/obidjon/f040444e-6cc9-447d-8ddc-e8eafca5597d.jpg',
    },
    {
      fullName: 'Gafurov Muxiddin Eshonqulovich',
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '12 yil tajriba',
      education:
        'Qarshi injener iqtisodiyot instituti (Yer kadastri va yerdan foydalanish)',
      workExperience:
        '“Turon mega story” MCHJ geodesist, “ENTER Engineering” Pte Ltd geodesist “MESMER – EAST” MCHJ geodesist',
      phone: '605',
      centrall_phone: '+99871 202 32 82',
      regions: ['Qashqadaryo', 'Surxondaryo'],
      image:
        'https://cdn.soliqservis.uz/service/muxiddin/bcf0072b-8a9a-4d40-ab89-aded45c0356a.jpg',
      // 'https://cdn.soliqservis.uz/service/muxa/99671eed-78b4-4aec-8c00-27d92d28362c.png',
    },
    {
      fullName: "Qudratov Ma'ruf Zokir o'g'li",
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '8 yil tajriba',
      education:
        'Samarqand davlat arxitektura-qurilish instituti (Geodeziya,kartogirafiya va kadastr)',
      workExperience:
        '“GEODEZIYA XIZMATLAARI” MCHJ muhandis geodesist, yetakchi geodesist, CHINA ROAD AND BRIDGE CORPORATION” xitoy kompaniyasida yetakchi geodesist, “ KOMMUNAL LOYIHA ILMIY-TADQIQOT INSTITUTI”DM yetakchi geodesist, “Uzbek Scaling 100MV PV Project SEPCO III” xitoy kompaniyasida yetakchi geodesist, “SIMPLE MURANO” MCHJ yetakchi geodesist, “500MV Zarafshan Wind Pover Project SEPCO III” xitoy kompaniyasida yetakchi  geodezist',
      phone: '615',
      centrall_phone: '+99871 202 32 82',
      regions: ['Navoiy', 'Buxoro'],
      image:
        'https://cdn.soliqservis.uz/service/maruf/2419503c-1a47-4eff-8601-ae18bd379a53.jpg',
    },
    {
      fullName: "Umarov Shahobiddin Faxrullo o'g'li",
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '3 yil tajriba',
      education:
        'Qarshi davlat texnika universiteti (Yer kadastri va yerdan foydalanish)',
      workExperience: '“TOG‘-KON QIDIRUV LOYIHA” MCHJ texnik geodesist',
      phone: '612',
      centrall_phone: '+99871 202 32 82',
      regions: ["Qoraqalpog'iston", 'Xorazm'],
      image:
        'https://cdn.soliqservis.uz/service/shaxobiddin1/7def1f5f-66c2-473b-85a5-107e98472d59.jpg',
    },
    {
      fullName: 'Kabulov Doston Kuanishbayevich',
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '5 yil tajriba',
      education:
        'Berdaq nomidagi Qoraqalpoq Davlat universiteti (geodeziya, kartografiya va kadastr)',
      workExperience:
        '“Enter Engineering Pte. Ltd” proekt C, X, K – geodesist, “Enter Engineering Pte. Ltd” proekt Surgil - geodezist',
      phone: '612',
      centrall_phone: '+99871 202 32 82',
      regions: ["Qoraqalpog'iston", 'Xorazm'],
      image:
        'https://cdn.soliqservis.uz/service/doston/c6e55a74-25ff-499a-98e4-bc047bb1dad4.jpg',
      // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
    },
    {
      fullName: 'Umirov Qahramon Masliddin o‘g‘li',
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '5 yil tajriba',
      education:
        'Samarqand davlat arxitektura-qurilish instituti (Geodeziya,kartogirafiya va kadastr)',
      workExperience:
        '“Inokraft” MCHJ injener geodesist, "Mirankul construction" MCHJ injener geodesist, "JAFARBEK AFSONA ISHONCH" injener geodesist',
      phone: '606',
      centrall_phone: '+99871 202 32 82',
      regions: ['Toshkent sh.', 'Toshkent v.', 'Sirdaryo'],
      image:
        'https://cdn.soliqservis.uz/service/qahramon/96532c2e-ac77-47b3-9a20-0dd2c6725d59.jpg',
      // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
    },
    {
      fullName: 'Tursunov Kamoliddin Suvon o‘g‘li',
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '5 yil tajriba',
      education:
        'Qarshi injener iqtisodiyot instituti (geologiya va tog‘ ishi)',
      workExperience:
        '“ARXITEKTURA QURILISH LOYIHA SERVIS” geodesist, “ENTER Engineering” Pte Ltd geodesist, ALKATAS- MESMER MCHJ geodezist',
      phone: '605',
      centrall_phone: '+99871 202 32 82',
      regions: ['Qashqadaryo', 'Surxondaryo'],
      image:
        'https://cdn.soliqservis.uz/service/kamoliddin/d92630fc-b5d0-4305-b4e0-5fe4881833fb.jpg',
      // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
    },
    {
      fullName: 'Islomov Shahriddin Maqsiddin o’g’li',
      position: 'Bosh mutaxassis - Marksheyder',
      experience: '5 yil tajriba',
      education:
        'Samarqand davlat arxitektura-qurilish instituti (Geodeziya,kartogirafiya va kadastr)',
      workExperience:
        '“GEODEZIYA XIZMATLAARI” MCHJ muhandis geodesist, “NAVOIY MILLING” MCHJ SHXK da geodesist marksheyder, “500MV Zarafshan Wind Pover Project SEPCO III” xitoy kompaniyasida yordamchi  geodesist marksheyder',
      phone: '615',
      centrall_phone: '+99871 202 32 82',
      regions: ['Navoiy', 'Buxoro'],
      image:
        'https://cdn.soliqservis.uz/service/shaxr/4e880b70-15de-4212-81d6-f10ca7b85740.jpg',
      // 'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
    },
  ];

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/services/surveying']);
  }

  call(phone: string): void {
    window.location.href = `tel:${phone.replace(/\s+/g, '')}`;
  }

  showDetails(specialist: any): void {
    this.selectedSpecialist = specialist;
    this.displayDialog = true;
  }

  openApplication(): void {
    this.router.navigate(['/services/surveying/services-apply']);
  }
}

// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { NgFor, NgIf } from '@angular/common';
// import { Tag } from 'primeng/tag';

// @Component({
//   selector: 'app-specialists',
//   imports: [NgFor, NgIf, Tag],
//   templateUrl: './specialists.component.html',
//   styleUrl: './specialists.component.css',
// })
// export class SpecialistsComponent {
//   lightboxVisible = false;
//   lightboxImages: string[] = [];
//   lightboxIndex = 0;

//   specialists = [
//     {
//       fullName: "Abdusattorov Rahmatilla Xamzajon o'g'li",
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '10 yil tajriba',
//       phone: '+998 91 007 77 76',
//       centrall_phone: '+99871 202 32 82',
//       regions: ["Farg'ona", 'Andijon', 'Namangan'],
//       images: [
//         'https://cdn.soliqservis.uz/service/rahmatilla/507a86bd-44fa-4138-bcb0-9d21e5d3b6a6.png',
//       ],
//     },
//     {
//       fullName: "Ashurov Ikrom Royim o'g'li",
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '10 yil tajriba',
//       phone: '+998 97 219 39 23',
//       centrall_phone: '+99871 202 32 82',
//       regions: ['Jizzax', 'Samarqand', 'Buxoro'],
//       images: [
//         'https://cdn.soliqservis.uz/service/ikrom/c04f5c40-5bef-4583-ad0e-453f42f7b56d.png',
//       ],
//     },
//     {
//       fullName: "Qahhorov Sardorbek Karim o'g'li",
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '10 yil tajriba',
//       phone: '+998 90 149 95 25',
//       centrall_phone: '+99871 202 32 82',
//       regions: ['Toshkent sh.', 'Toshkent v.', 'Sirdaryo'],
//       images: [
//         'https://cdn.soliqservis.uz/service/sardor/751e9313-319c-4b1a-8c24-b0b625f65a94.png',
//       ],
//     },
//     {
//       fullName: "Ayg'anov Abdulla Yusupovich",
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '8 yil tajriba',
//       phone: '+998 94 585 51 11',
//       centrall_phone: '+99871 202 32 82',
//       regions: ['Jizzax', 'Samarqand', 'Buxoro'],
//       images:[
//         'https://cdn.soliqservis.uz/service/abdulla/94817f31-be1e-4946-bfa0-65d145c5e879.png'],
//     },
//     {
//       fullName: "Xasanboyev Obidjon Xolibullo o'g'li",
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '8 yil tajriba',
//       phone: '+998 94 133 39 43',
//       centrall_phone: '+99871 202 32 82',
//       regions: ["Farg'ona", 'Andijon', 'Namangan'],
//       images:[
//         'https://cdn.soliqservis.uz/service/obid/06af51a4-d347-49af-9ffe-183798ae8c87.png'],
//     },
//     {
//       fullName: 'Gafurov Muxiddin Eshnoshikulov',
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '12 yil tajriba',
//       phone: '+998 88 000 33 84',
//       centrall_phone: '+99871 202 32 82',
//       regions: ['Qashqadaryo', 'Surxondaryo'],
//       images: [
//         'https://cdn.soliqservis.uz/service/muxa/99671eed-78b4-4aec-8c00-27d92d28362c.png',
//       ],
//     },
//     {
//       fullName: "Qudratov Ma'ruf Zokir o'g'li",
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '8 yil tajriba',
//       phone: '+998 93 226 28 06',
//       centrall_phone: '+99871 202 32 82',
//       regions: ['Navoiy', 'Xorazm'],
//       images: [
//         'https://cdn.soliqservis.uz/service/maruf/7a0ffe3b-3cf0-4572-926a-955806ccdf9b.png',
//       ],
//     },
//     {
//       fullName: "Umarov Shahobiddin Faxrullo o'g'li",
//       position: 'Bosh mutaxassis - Marksheyder',
//       experience: '3 yil tajriba',
//       phone: '+998 88 285 82 83',
//       centrall_phone: '+99871 202 32 82',
//       regions: ["Qoraqalpog'iston", 'Xorazm'],
//       images: [
//         'https://cdn.soliqservis.uz/service/shaxob/ec6471c2-23f9-495f-af8d-71ef501f4ff4.png',
//       ],
//     },
//   ];

//   constructor(private router: Router) {}

//   goBack(): void {
//     this.router.navigate(['/services/surveying']);
//   }

//   call(phone: string): void {
//     window.location.href = `tel:${phone.replace(/\s+/g, '')}`;
//   }

//   openLightbox(images: string[], index: number): void {
//     this.lightboxImages = images;
//     this.lightboxIndex = index;
//     this.lightboxVisible = true;
//   }

//   closeLightbox(): void {
//     this.lightboxVisible = false;
//   }

//   prevImage(): void {
//     this.lightboxIndex =
//       (this.lightboxIndex - 1 + this.lightboxImages.length) %
//       this.lightboxImages.length;
//   }

//   nextImage(): void {
//     this.lightboxIndex = (this.lightboxIndex + 1) % this.lightboxImages.length;
//   }
// }
