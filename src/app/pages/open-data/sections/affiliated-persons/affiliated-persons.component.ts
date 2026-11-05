import { Component } from '@angular/core';
import { Card } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';

interface AffiliatedPerson {
  id: number;
  fullName: string;
  location: string;
  basis: string;
}

@Component({
  selector: 'app-affiliated-persons',
  imports: [Card, TableModule, Button],
  templateUrl: './affiliated-persons.component.html',
  styleUrl: './affiliated-persons.component.css',
})
export class AffiliatedPersonsComponent {
  title = `"Soliq-servis" AJ affillangan shaxslari ro'yxati`;
  actualDate = '19.06.2026 yil holatiga';

  persons: AffiliatedPerson[] = [
    {
      id: 1,
      fullName: `O'zbekiston Respublikasi Soliq qo'mitasi`,
      location: 'Toshkent sh.',
      basis: `Jamiyatning ustav kapitalida 20 va undan ortiq foizga egalik qiluvchi yuridik shaxs`,
    },
    {
      id: 2,
      fullName: 'Narziev Yigitali Shodmonovich',
      location: 'Toshkent sh.',
      basis: 'Kuzatuv kengashi raisi',
    },
    {
      id: 3,
      fullName: 'Turopov Berdiyor Eshonkulovich',
      location: 'Toshkent sh.',
      basis: `Kuzatuv kengashi a'zosi`,
    },
    {
      id: 4,
      fullName: 'Qurbanov Ziyodaddin Raximovich',
      location: 'Toshkent sh.',
      basis: `Kuzatuv kengashi a'zosi`,
    },
    {
      id: 5,
      fullName: 'Saidbekova Sayyoraxon Xasanbekovna',
      location: 'Toshkent sh.',
      basis: `Kuzatuv kengashi a'zosi`,
    },
    {
      id: 6,
      fullName: 'Ataqulov Asliddin Salaxitdinovich',
      location: 'Toshkent sh.',
      basis: `Kuzatuv kengashi a'zosi`,
    },
    {
      id: 7,
      fullName: 'Bazarov Xurshid Mirzajanovich',
      location: 'Toshkent sh.',
      basis: 'Bosh direktor',
    },
    {
      id: 8,
      fullName: '“Innovatsion aloqa va xizmat korsatish” МЧЖ',
      location: 'Toshkent sh.',
      basis: 'Shuʼba xoʻjalik jamiyati',
    },
    {
      id: 9,
      fullName: '“Yangi texnologiyalar" ilmiy-axborot markazi” АЖ',
      location: 'Toshkent sh.',
      basis: 'ushbu jamiyat ustav fondining (ustav kapitalining) yigirma foizi va undan ortiq foiziga egalik qiluvchi ayni bir shaxs qaysi yuridik shaxs ustav fondining (ustav kapitalining) yigirma foizi va undan ortiq foiziga egalik qilsa, oʻsha yuridik shaxs',
    },
  ];

  downloadPdf(): void {
    const link = document.createElement('a');
    link.href = 'https://cdn.soliqservis.uz/service/afillanganlar-new/412b491d-e352-4b7a-a3d0-f241b5c265fa.docx';
    link.download = 'Affillangan-shaxslar-royxati';
    link.click();
  }
}
