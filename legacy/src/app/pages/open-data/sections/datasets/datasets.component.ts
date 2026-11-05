import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-open-data-datasets',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './datasets.component.html',
  styleUrl: './datasets.component.css'
})
export class OpenDataDatasetsComponent {
  items: Array<{ key: string; href?: string }>= [
    { key: 'DATASETS.ITEMS.I1', href: '#' },
    { key: 'DATASETS.ITEMS.I2', href: '#' },
    { key: 'DATASETS.ITEMS.I3', href: '#' },
    { key: 'DATASETS.ITEMS.I4', href: 'https://api.soliq-servis.uz/wp-content/uploads/2024/08/Xaridlar-2023-yil-2.pdf' },
    { key: 'DATASETS.ITEMS.I5', href: '#' },
    { key: 'DATASETS.ITEMS.I6', href: '#' },
    { key: 'DATASETS.ITEMS.I7', href: '#' },
    { key: 'DATASETS.ITEMS.I8', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/isobot_2025_yanvar__-_kopiya-17-if-1.pdf' },
    { key: 'DATASETS.ITEMS.I9', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/ilova-kadr-1.pdf' },
    { key: 'DATASETS.ITEMS.I10', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/Korxonaning_lokal_hujjatlari.pdf' },
    { key: 'DATASETS.ITEMS.I11', href: '#' },
    { key: 'DATASETS.ITEMS.I12', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/Korxonaning_ichki_hujjatlari.pdf' },
    { key: 'DATASETS.ITEMS.I13', href: 'https://api.soliq-servis.uz/wp-content/uploads/2025/03/3-s-HQ_11.03.2025-y.pdf' },
    { key: 'DATASETS.ITEMS.I14', href: '#' },
    { key: 'DATASETS.ITEMS.I15', href: '#' },
    { key: 'DATASETS.ITEMS.I16', href: '#' },
    { key: 'DATASETS.ITEMS.I17', href: '#' },
    { key: 'DATASETS.ITEMS.I18', href: '#' },
    { key: 'DATASETS.ITEMS.I19', href: '#' },
    { key: 'DATASETS.ITEMS.I20', href: '#' },
    { key: 'DATASETS.ITEMS.I21', href: '#' },
    { key: 'DATASETS.ITEMS.I22', href: '#' },
  ];
}


