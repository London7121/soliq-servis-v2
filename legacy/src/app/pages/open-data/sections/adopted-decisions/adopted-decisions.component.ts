import { Component } from '@angular/core';
import { Card } from "primeng/card";
import { TableModule } from "primeng/table";

interface QarorRow {
  num: string;
  decisionText: string;
  votes: string;
}

interface QarorGroup {
  id: number;
  date: string;
  rows: QarorRow[];
}

@Component({
  selector: 'app-adopted-decisions',
  imports: [Card, TableModule],
  templateUrl: './adopted-decisions.component.html',
  styleUrl: './adopted-decisions.component.css',
})
export class AdoptedDecisionsComponent {
  title = 'Aksiyadorlarning umumiy yig\'ilishida qabul qilingan qarorlar bo\'yicha ovoz berish yakunlari';

  qarorlar: QarorGroup[] = [
    {
      id: 1,
      date: `"Soliq-servis" AJ yagona aksiyadorining 2026-yil 3-iyunda qabul qilingan qarori va ovoz berish natijalari:`,
      rows: [
        {
          num: '1.',
          decisionText: `1.1. Jamiyatning yangi tahrirdagi tashkiliy tuzilmasi ilovaga muvofiq tasdiqlansin hamda Jamiyat xodimlarining umumiy soni 2 018 nafar etib belgilansin.
1.2. Jamiyat Yagona aksiyadorining 2026-yil 24-martdagi 4-son qaroriga ilova o'z kuchini yo'qotgan deb hisoblansin.`,
          votes: `4 000 000 dona ovoz (100 foiz)`,
        },
      ],
    },
    {
      id: 2,
      date: `"Soliq-servis" AJ yagona aksiyadorining 2026-yil 24-martda qabul qilingan qarori va ovoz berish natijalari:`,
      rows: [
        {
          num: '1.',
          decisionText: `1.1. Jamiyatning yangi tahrirdagi tashkiliy tuzilmasi ilovaga muvofiq tasdiqlansin hamda Jamiyat xodimlarining umumiy soni 210 nafar etib belgilansin.
1.2. Jamiyati Yagona aksiyadorining 2026-yil 10-martdagi 3-son qaroriga ilova o'z kuchini yo'qotgan deb hisoblansin.`,
          votes: `4 000 000 dona ovoz (100 foiz)`,
        },
      ],
    },
    {
      id: 3,
      date: `"Soliq-servis" AJ yagona aksiyadorining 2026-yil 10-martda qabul qilingan qarori va ovoz berish natijalari:`,
      rows: [
        {
          num: '1.',
          decisionText: `1.1. "Soliq-servis" AJ Jamiyatning yangi tahrirdagi tashkiliy tuzilmasi ilovaga muvofiq tasdiqlansin hamda Jamiyat xodimlarining umumiy soni 182 nafar etib belgilansin.
1.2. "Soliq-servis" AJ ijroiya organi (X.Bazarov) – ikki haftalik muddatda Soliq qo'mitasi Hay'ati majlisining 2025-yil 1-avgustdagi 8-"S"-sonli qaroriga 2a-ilovani o'z kuchini yo'qotgan deb topish bo'yicha taklifni belgilangan tartibda Soliq qo'mitasiga kiritsin.`,
          votes: `4 000 000 dona ovoz (100 foiz)`,
        },
      ],
    },
  ];
}
