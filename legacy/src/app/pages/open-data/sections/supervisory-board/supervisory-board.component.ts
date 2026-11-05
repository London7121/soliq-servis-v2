import { Component } from '@angular/core';
import { Card } from 'primeng/card';

interface KengashMember {
  id: number;
  fullName: string;
  workPlace: string;
  role: string;
}

@Component({
  selector: 'app-supervisory-board',
  imports: [Card],
  templateUrl: './supervisory-board.component.html',
  styleUrl: './supervisory-board.component.css',
})
export class SupervisoryBoardComponent {
  title = `"Soliq-servis" AJning Kuzatuv kengashi a'zolari`;
  subtitle = 'TARKIBI';

  members: KengashMember[] = [
    {
      id: 1,
      fullName: 'Narziev Yigitali Shodmonovich',
      workPlace: `O'zbekiston Respublikasi Soliq qo'mitasi`,
      role: 'Rais maslahatchisi',
    },
    // {
    //   id: 2,
    //   fullName: 'Turopov Berdiyor Eshonkulovich',
    //   workPlace: `Yirik soliq to'lovchilar bo'yicha hududlararo soliq inspeksiyasi`,
    //   role: 'bosh inspektori',
    // },
    {
      id: 3,
      fullName: 'Qurbanov Ziyodaddin Raximovich',
      workPlace: `O'zbekiston Respublikasi Soliq qo'mitasi`,
      role: `boshqarmasi boshlig'i`,
    },
    {
      id: 4,
      fullName: 'Saidbekova Sayyoraxon Xasanbekovna',
      workPlace: `"Yangi texnalogiyalar ilmiy axborot markazi" AJ`,
      role: `bo'lim boshlig'i-bosh hisobchi`,
    },
  ];
}
