import { Component } from '@angular/core';
import { Card } from 'primeng/card';
import { Button } from 'primeng/button';
import { Divider } from 'primeng/divider';
import { TranslateModule } from '@ngx-translate/core';
import {
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from 'primeng/accordion';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-corruption',
  imports: [
    Card,
    Button,
    Divider,
    Accordion,
    AccordionPanel,
    AccordionHeader,
    AccordionContent,
    TranslateModule,
    NgFor,
    NgIf,
  ],
  templateUrl: './corruption.component.html',
  styleUrl: './corruption.component.css',
})
export class CorruptionComponent {
  activeValue: string | null = null;
  activeMainSection: string | null = "channels";
  // activeValue: string | null = '1';
  // activeMainSection: string | null = 'corruption';

  documents = [
    {
      value: '1',
      category: 'Qonunlar',
      files: [
        {
          name: 'Birlashgan millatlar tashkilotining korrupsiyaga qarshi konvensiyasiga (Nyu-york, 2003-yil 31 - oktabr) O‘zbekiston Respublikasining qo‘shilishi to‘g‘risida (O‘RQ-158-son 07.07.2008 yil)',
          url: 'https://lex.uz/docs/-3088008',
        },
        {
          name: 'Korrupsiyaga qarshi kurashish to‘g‘risida',
          url: 'https://lex.uz/docs/-3088008',
        },
      ],
    },
    {
      value: '2',
      category: 'Farmonlar va qarorlar',
      files: [
        {
          name: 'Davlat hokimiyati va boshqaruvi organlari, shu jumladan ularning hududiy bo‘linmalari, davlat unitar korxonalari va muassasalari, davlat ulushi 50 foizdan yuqori tashkilotlar faoliyatida korrupsiyaviy xavf-xatarlarni aniqlash va baholash uslubiyotini tasdiqlash to‘g‘risida',
          url: 'https://api-portal.gov.uz/uploads/4835604b-1c36-392c-b873-bb8b95e36a47_media_.pdf',
        },
        {
          name: 'Korrupsiyaga qarshi kurashish ishlarining samaradorligini reyting baholashni mustaqil amalga oshiruvchi ekspertlar guruhi tarkibini shakllantirish va uning faoliyatini tashkil etish tartibini tasdiqlash toʻgʻrisida',
          url: 'https://api-portal.gov.uz/uploads/fb0a6573-75bc-ab18-b1e5-814a89e480a3_media_.pdf',
        },
        {
          name: 'Davlat boshqaruvi sohasida korrupsiyaviy xavf-xatarlarni bartaraf etish mexanizmlarini takomillashtirish va ushbu sohada jamoatchilik ishtirokini kengaytirish chora-tadbirlari to‘g‘risida',
          url: 'https://api-portal.gov.uz/uploads/be63914e-db30-8810-c0d2-6b384061a1fe_media_.pdf',
        },
        {
          name: 'O‘zbekiston Respublikasida korrupsiyaga qarshi kurashish tizimini yanada takomillashtirish chora-tadbirlari to‘g‘risida ',
          url: 'https://api-portal.gov.uz/uploads/9fb0eabc-50b9-d476-8117-85e5a9c335d1_media_.pdf',
        },
        {
          name: 'O‘zbekiston Respublikasida korrupsiyaga qarshi kurashish tizimini takomillashtirish bo‘yicha qo‘shimcha chora-tadbirlar to‘g‘risida',
          url: 'https://api-portal.gov.uz/uploads/fcc2be41-4a5b-d46e-a01a-fc4994bf3282_media_.pdf',
        },
        {
          name: 'Korrupsiyaga oid huquqbuzarlik haqida xabar bergan yoki korrupsiyaga qarshi kurashishga boshqa tarzda ko‘maklashgan shaxslarni rag‘batlantirish tartibi to‘g‘risida Nizom (VMQ-829-son, 31.12.2020 yil )',
          url: 'https://lex.uz/docs/-5193571',
        },
        {
          name: 'Korrupsiyaga qarshi kurashish ishlarining samaradorligini reyting baholash tizimini joriy etish chora-tadbirlari to‘g‘risida (PQ-81-son 12.01.2022 yil)',
          url: 'https://lex.uz/docs/-5819319',
        },
        {
          name: 'Korrupsiyaga qarshi kurashish faoliyatini samarali tashkil etishga doir qo‘shimcha chora-tadbirlar to‘g‘risida (PQ-5177-son 06.07.2021 yil)',
          url: 'https://lex.uz/docs/-5495533',
        },
        {
          name: 'Davlat organlari va tashkilotlarining korrupsiyaga qarshi ichki nazorat bo‘linmalari mustaqilligini ta’minlash hamda faoliyati samaradorligini oshirish chora-tadbirlari to‘g‘risida (PQ-147 son, 21.04.2025-yil)',
          url: 'https://lex.uz/docs/-7486279',
        },
        {
          name: 'Korrupsiyaga qarshi kurashish tizimini yanada takomillashtirish bo‘yicha belgilangan ustuvor vazifalar ijrosini samarali tashkil etishga doir chora-tadbirlar to‘g‘risida  (PF-47-son, 21.04.2025-yil)',
          url: 'https://lex.uz/docs/-7486412',
        },
      ],
    },
    {
      value: '3',
      category: "Ichki me'yoriy hujjatlar",
      files: [
        {
          name: 'Soliq qo‘mitasining korrupsiyaga qarshi kurashish Siyosati',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/2a21610a-ebfd-f45d-9f8a-ac9f1fd9fb90_media_.pdf',
        },
        {
          name: 'Oʻzbekiston Respublikasi Soliq qoʻmitasi tizimidagi tashkilotlarga ishga qabul qilish tartibi toʻgʻrisida Nizom',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/811a3d99-bfec-44c1-d863-f27a8cacff05_media_.pdf',
        },
        {
          name: 'Davlat soliq xizmati organlari xodimlarining odob-axloq qoidalari',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/8438e413-2982-04be-ef39-53a0dec336b8_media_.pdf',
        },
        {
          name: 'Salbiy holatlar va favqulodda hodisalar haqidagi axborotlarni taqdim etish tartibini takomillashtirish to‘g‘risida',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/3a436bb7-b172-5eeb-2809-51effd373391_media_.pdf',
        },
        {
          name: 'Soliq tizimida korrupsiyaviy xavf-xatarlarni baholash uslubiyoti',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/04899192-a8f9-b892-28b1-a1c03b1a702d_media_.pdf',
        },
        {
          name: 'Soliq tizimida manfaatlar to‘qnashuvining oldini olish bo‘yicha nizom',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/82a47acb-8b0a-76e6-8d9b-88e3eee8b10a_media_.pdf',
        },
        {
          name: 'Soliq tizimida aloqa kanallari orqali korrupsiyaviy xatti-harakatlar to‘g‘risida kelib tushgan xabarlarni qabul qilish va ko‘rib chiqish reglamenti',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/46dbefa8-b2be-8ec8-4283-d327f9e48313_media_.pdf',
        },
        {
          name: 'Soliq tizimi xodimlarini odob-axloq va korrupsiyaga qarshi kurashish sohasida o‘qitilishini tashkil etish bo‘yicha yo‘riqnoma',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/b7370f84-53eb-90cb-a12d-1530fa42aba5_media_.pdf',
        },
        {
          name: 'Soliq tizimida kontragentlarni tekshirishga oid yo‘riqnoma',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/7aefd86c-5488-e2b6-9fd3-c9b0be5ac64a_media_.pdf',
        },
        {
          name: 'Soliq tizimida korrupsiyaga qarshi kurashish samaradorligini monitoring va nazorat qilish uslubiyoti',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/5e6f22e3-b675-75f2-2d5c-d24960a94096_media_.pdf',
        },
        {
          name: 'Soliq tizimida korrupsiyaga qarshi kurashish tizimining holati haqidagi hisobotni shakllantirish va taqdim etish reglamenti',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/9b6af8ad-8947-9a27-2f70-6a8aac33628e_media_.pdf',
        },
        {
          name: 'Davlat xaridlari va xarid komissiyasi to‘g‘risida nizom',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/874be134-6b6b-d8b5-96ce-cf15e54f2184_media_.pdf',
        },
        {
          name: 'Korrupsiyaga qarshi kurashish bo‘yicha milliy kengash yig‘ilishida belgilab berilgan topshiriqlar ijrosini ta’minlash to‘g‘risida',
          url: 'https://api-portal.gov.uz/uploads/29/2025/09/20/70875c09-b595-c193-578f-d09625915a5a_media_.pdf',
        },
      ],
    },
    {
      value: '4',
      category: 'Manfaatlar to‘qnashuvi to‘g‘risida',
      files: [
        {
          name: 'Mavjud manfaatlar toʻqnashuvi toʻgʻrisida xabarnoma',
          url: 'https://api-portal.gov.uz/uploads/1b310bef-92b0-f55e-6080-d4089cb9be6a_media_.pdf',
        },
        {
          name: 'Ehtimoliy manfaatlar toʻqnashuvi toʻgʻrisida deklaratsiya',
          url: 'https://api-portal.gov.uz/uploads/389f5dd2-04aa-281e-f6ab-c338ecde3229_media_.pdf',
        },
        {
          name: 'Manfaatlar toʻqnashuvini hisobga olish reyestri',
          url: 'https://cdn.soliqservis.uz/service/manftqnshreystri/313d6e3d-b1e9-458b-956f-959003ffb06c.pdf',
        },
        {
          type: 'image',
          name: 'rasm1',
          url: 'https://cdn.soliqservis.uz/service/cor1/777d5862-ebc8-4ef7-810f-de82053a8e12.jpg',
        },
        {
          type: 'image',
          name: 'rasm2',
          url: 'https://cdn.soliqservis.uz/service/cor2/ae2de587-aab1-4aee-abbe-7e3ee189419f.jpg',
        },
      ],
    },
  ];

  phones = [
    {
      region:
        'Yirik soliq to‘lovchilar bo‘yicha hududlararo soliq inspeksiyasi',
      security: '(71)-202-21-52',
      trust: '(71) 202-21-04',
    },
    {
      region: 'Qoraqalpog‘iston Respublikasi',
      security: '(61)-222-79-02',
      trust: '(61) 222-00-33',
    },
    {
      region: 'Andijon viloyati',
      security: '(74)-223-95-21',
      trust: '(74) 223-95-23',
    },
    {
      region: 'Buxoro viloyati',
      security: '(65)-221-30-03',
      trust: '(65) 221-26-89',
    },
    {
      region: 'Jizzax viloyati',
      security: '(72)-226-21-78',
      trust: '(72) 222-07-00',
    },
    {
      region: 'Qashqadaryo viloyati',
      security: '(75)-225-18-47',
      trust: '(75) 225-10-82',
    },
    {
      region: 'Navoiy viloyati',
      security: '(79)-220-60-07',
      trust: '(79) 223-53-71',
    },
    {
      region: 'Namangan viloyati',
      security: '(69)-227-91-52',
      trust: '(69) 227-91-96',
    },
    {
      region: 'Samarqand viloyati',
      security: '(55)-704-10-34',
      trust: '(55) 704-06-16',
    },
    {
      region: 'Surxondaryo viloyati',
      security: '(76)-224-16-17',
      trust: '(76) 223-29-64',
    },
    {
      region: 'Sirdaryo viloyati',
      security: '(67)-225-35-57',
      trust: '(55) 651-03-42',
    },
    {
      region: 'Toshkent viloyati',
      security: '(78)-150-49-98',
      trust: '(55) 900-03-62',
    },
    {
      region: 'Farg‘ona viloyati',
      security: '(73)-241-70-93',
      trust: '(73) 241-70-61',
    },
    {
      region: 'Xorazm viloyati',
      security: '(62)-223-11-22',
      trust: '(62) 223-10-10',
    },
    {
      region: 'Toshkent shahar',
      security: '(78)-140-32-56',
      trust: '(71) 244-54-86',
    },
    {
      region: 'Soliq qo‘mitasi',
      security: '(71) 244-98-60',
      trust: '(71) 244-98-98',
    },
    {
      region: 'Soliq-servis',
      security: '(71) 202-32-82',
      trust: '620, 785',
    },
  ];

  contacts = [
    {
      icon: 'pi pi-envelope',
      title: 'E-mail',
      type: 'email',
      value: 'org@soliq.uz',
    },
    {
      icon: 'pi pi-phone',
      title: 'Ishonch telefonlari',
      type: 'phones',
      values: [
        {
          label: 'Call center',
          display: '1198',
          tel: '1198',
        },
        {
          label: 'Ishonch telefoni',
          display: '71 244 98 98',
          tel: '+998712449898',
        },
      ],
    },
    {
      icon: 'pi pi-send',
      title: 'Telegram Bot',
      type: 'link',
      label: 'dsq_anticorrupciya_bot',
      value: 'https://t.me/dsq_anticorrupciya_bot',
    },
    {
      icon: 'pi pi-globe',
      title: 'Veb-sayt',
      type: 'link',
      label: 'gov.uz/soliq',
      value: 'https://gov.uz/soliq/anti-corruption/',
    },
  ];

  get conflictSection() {
    return this.documents.find((item) => item.value === '4');
  }

  get corruptionSections() {
    return this.documents.filter((item) =>
      ['1', '2', '3'].includes(item.value),
    );
  }

  toggleMainSection(section: string) {
    this.activeMainSection =
      this.activeMainSection === section ? null : section;
  }

  openFile(url: string) {
    window.open(url, '_blank');
  }

  openOne(value: string) {
    this.activeValue = value;
  }
}
