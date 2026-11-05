import { Component } from '@angular/core';
import { Card } from 'primeng/card';
import { Button } from 'primeng/button';

interface DocFile {
  id: number;
  label: string;
  icon: string;
  link: string;
  fileName: string;
}

@Component({
  selector: 'app-key-facts',
  imports: [Card, Button],
  templateUrl: './key-facts.component.html',
  styleUrl: './key-facts.component.css',
})
export class KeyFactsComponent {
  title = 'Jamiyat faoliyatidagi muhim faktlar';
  subtitle = `"Soliq-servis" AJ faoliyatiga oid asosiy va muhim hujjatlar`;
  title1 = `"Soliq-servis" AJ tasarrufidagi avtomobillar ro'yxati`;

  docs: DocFile[] = [
    {
      id: 1,
      label: '30.09.2025 yildagi 25-sonli muhim fakt',
      icon: 'pi pi-book',
      link: 'https://cdn.soliqservis.uz/service/fakt-30.09.2025/9f0c95b3-7db4-45fd-9260-83ccbad45699.docx',
      fileName: '30.09.2025 yildagi 25-sonli muhim fakt',
    },
    {
      id: 2,
      label: '10.03.2026 yildagi 6-sonli muhim fakt',
      icon: 'pi pi-sitemap',
      link: 'https://cdn.soliqservis.uz/service/fakt-10.03.2026/e6ed1b2e-fa63-427d-9f5b-466a810d51cc.docx',
      fileName: '10.03.2026 yildagi 6-sonli muhim fakt',
    },
    {
      id: 3,
      label: '24.03.2026 yildagi 6-sonli muhim fakt',
      icon: 'pi pi-chart-line',
      link: 'https://cdn.soliqservis.uz/service/fakt-24.03.2026/6c416246-7a73-4da4-98f9-c79584407cfc.docx',
      fileName: '24.03.2026 yildagi 6-sonli muhim fakt',
    },
    {
      id: 4,
      label: '03.06.2026 yildagi 6-sonli muhim fakt',
      icon: 'pi pi-shield',
      link: 'https://cdn.soliqservis.uz/service/fakt-03.06.2026/726caa93-fc37-456f-9724-fdb02cfca6e5.docx',
      fileName: '03.06.2026 yildagi 6-sonli muhim fakt',
    },
    {
      id: 5,
      label: '30.06.2026 yildagi 6-sonli muhim fakt',
      icon: 'pi pi-shield',
      link: 'https://cdn.soliqservis.uz/service/fakt5/8f6c4f07-dfc0-4564-a58f-3395bd5f5e08.docx',
      fileName: '30.06.2026 yildagi 6-sonli muhim fakt',
    },
    {
      id: 6,
      label: '27.08.2026 yildagi 6-sonli muhim fakt',
      icon: 'pi pi-shield',
      link: 'https://cdn.soliqservis.uz/service/muhim-fakt-avgust/ba3ed466-e8ba-4e9b-8bdc-a131855c07ac.docx',
      fileName: '27.08.2026 yildagi 6-sonli muhim fakt',
    }
  ];
  docs1: DocFile[] = [
    {
      id: 1,
      label: '"Soliq-servis" AJ tasarrufidagi avtomobillar ro\'yxati',
      icon: 'pi pi-book',
      link: 'https://cdn.soliqservis.uz/service/ss-servis-cars/3c60e4da-c655-4a09-a4db-8745839fff26.xlsx',
      fileName: 'Soliq-servis AJ tasarrufidagi avtomobillar ro\'yxati',
    }
  ];

  downloadDoc(doc: DocFile): void {
    const link = document.createElement('a');
    link.href = `${doc.link}`;
    link.download = doc.fileName;
    link.click();
  }
}
