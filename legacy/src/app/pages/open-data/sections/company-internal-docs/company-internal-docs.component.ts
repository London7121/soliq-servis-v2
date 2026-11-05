import { Component } from '@angular/core';
import { Card } from 'primeng/card';

interface DocFile {
  id: number;
  label: string;
  icon: string;
  link: string;
  fileName: string;
}

@Component({
  selector: 'app-company-internal-docs',
  imports: [Card],
  templateUrl: './company-internal-docs.component.html',
  styleUrl: './company-internal-docs.component.css',
})
export class CompanyInternalDocsComponent {
  title = `Korporativ boshqaruv masalalari bo‘yicha jamiyatning ichki hujjatlari`;
  subtitle = `"Soliq-servis" AJ faoliyatini tartibga soluvchi nizomlar`;

  docs: DocFile[] = [
    {
      id: 1,
      label: `Yagona aksiyadori to'g'risidagi Nizom`,
      icon: 'pi pi-user',
      link: 'https://cdn.soliqservis.uz/service/nizom2/fb8c27b1-4599-461b-bd77-9db379f638e7.pdf',
      fileName: 'yagona-aksiyadori-nizomi.pdf',
    },
    // {
    //   id: 2,
    //   label: `Kuzatuv kengashi to'g'risidagi Nizom`,
    //   icon: 'pi pi-users',
    //   link: 'https://cdn.soliqservis.uz/service/nizom3/ff885f34-42c7-433d-af8b-bfc0a3d1a214.pdf',
    //   fileName: 'kuzatuv-kengashi-nizomi.pdf',
    // },
    {
      id: 14,
      label: `Kuzatuv kengashi a'zolariga haq to'lash tartibi to'g'risidagi nizom`,
      icon: 'pi pi-users',
      link: 'https://cdn.soliqservis.uz/service/kuzatuv-kengashi/acdc85d2-f189-4600-b745-52a2ada20f96.pdf',
      fileName: 'kuzatuv-kengashi-a\'zolariga-haq-tolash-tartibi-to\'g\'risidagi-nizom.pdf',
    },
    {
      id: 3,
      label: `Ijroiya organi to'g'risidagi Nizom`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/nizom1/2baf6418-c8a2-4224-9879-cf9b2c5bc344.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 4,
      label: `"Korrupsiyaga qarshi kurashish va etika qo‘mitasi to‘g‘risida"gi nizom`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“Korrupsiyaga qarshi kurashish va etika qo‘mitasi to‘g‘risida”gi nizom/d6595f54-4011-4156-9d7f-8d58ad560d27.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 5,
      label: `“Soliq-servis” aksiyadorlik jamiyati`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATI/1cc26138-c9c0-40a3-b5fc-0ac3e438dbca.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 6,
      label: `“Audit qo‘mitasi to‘g‘risida”ni nizom`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“Audit qo‘mitasi to‘g‘risida”ni nizom/2d5d35d3-f0ad-411e-9325-9fa4d46533eb.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 7,
      label: `“Soliq-servis” aksiyadorlik jamiyati kuzatuv kengashining strategiya va investitsiyalar qo‘mitasi to‘g‘risidagi nizom`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATI KUZATUV KENGASHINING STRATEGIYA VA INVESTITSIYALAR QO‘MITASI TO‘G‘RISIDAGI NIZOM/656a413d-bd9d-44f6-b882-afdee4c9ac90.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 8,
      label: `“Soliq-servis” aksiyadorlik jamiyatini boshqarish siyosati`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS”AKSIYADORLIK JAMIYATINI BOSHQARISH SIYOSATI/f3629a67-fdc0-45eb-a8c6-39c2cfc01a34.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 9,
      label: `“Soliq-servis” aksiyadorlik jamiyati korporativ kotibi to‘g‘risida`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” aksiyadorlik jamiyati korporativ kotibi to‘g‘risida/9d2417f6-98a3-408e-95e8-e263d5b296ca.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 10,
      label: `“Soliq-servis” aksiyadorlik jamiyatining boshqaruv organlari hisobotlariga doir talablar to‘g‘risidagi`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATINING BOShQARUV ORGANLARI HISOBOTLARIGA DOIR TALABLAR TO‘G‘RISIDAGI/d5ea2716-1aee-41af-82b6-d38fdb9a4c0f.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 11,
      label: `"Soliq-servis" aksiyadorlik jamiyati qoidabuzarliklar haqida xabardor qilish siyosati`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATINING QOIDABUZARLIKLAR HAQIDA XABARDOR QILISH SIYOSATI/26da4966-f6b2-4e19-805a-2d35c7268993.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 12,
      label: `"Soliq-servis" aksiyadorlik jamiyati manfaatlar`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS” AKSIYADORLIK JAMIYATI MANFAATLAR/3fa1fcbe-448d-45c5-918f-7b895f8ca6f1.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
    {
      id: 13,
      label: `“Soliq-servis” aksiyadorlik jamiyati axborot siyosati to‘g‘risidagi nizom`,
      icon: 'pi pi-briefcase',
      link: 'https://cdn.soliqservis.uz/service/“SOLIQ-SERVIS”AKSIYADORLIK JAMIYATINING AXBOROT SIYOSATI TO‘G‘RISIDAGI NIZOMI.pdf/2bce2c32-f0f2-445b-a065-c94b6c277d05.pdf',
      fileName: 'ijroiya-organi-nizomi.pdf',
    },
  ];

  openPdf(doc: DocFile): void {
    window.open(doc.link, '_blank');
  }
}
