import * as XLSX from 'xlsx';
import { Component } from '@angular/core';
import {
  CALL_CENTER_INFO,
  IVR_GREETING,
  IVR_LANGUAGE_OPTIONS,
  IVR_MENU,
} from '../../../models/call-center.data';
import { Tag } from 'primeng/tag';
import {
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from 'primeng/accordion';
import { NgFor, NgIf } from '@angular/common';
import { TimelineModule } from 'primeng/timeline';
import { Button } from 'primeng/button';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { TableModule } from 'primeng/table';
import { NgxDocViewerModule } from 'ngx-doc-viewer';
import { TranslateService, TranslateModule } from '@ngx-translate/core';

type Lang = 'uz' | 'ru';

@Component({
  selector: 'app-call-center',
  imports: [
    Tag,
    Accordion,
    AccordionPanel,
    AccordionHeader,
    AccordionContent,
    NgFor,
    TimelineModule,
    NgIf,
    Button,
    PdfViewerModule,
    TableModule,
    NgxDocViewerModule,
    TranslateModule,
  ],
  templateUrl: './call-center.component.html',
  styleUrl: './call-center.component.css',
})
export class CallCenterComponent {
  menu = IVR_MENU;
  info = CALL_CENTER_INFO;
  greeting = IVR_GREETING;
  languages = IVR_LANGUAGE_OPTIONS;

  cols: any[] = [];
  excelData: any[] = [];
  selectedLanguage: Lang = (sessionStorage.getItem('lang') as Lang) || 'uz';
  constructor(private translate: TranslateService) {}
  showPdf: boolean = false;
  // Oylik infografika va yig'ma statistika (Call-markaz bo'limi yuboradi, har oy yangilanadi)
  pdf_src = '/assets/pdf/infografika-sentabr-2026.pdf';
  currentFile = this.pdf_src;
  statsFile = {
    uz: '/assets/pdf/callcenter-statistika-01-10-2026-uz.pdf',
    ru: '/assets/pdf/callcenter-statistika-01-10-2026-ru.pdf',
  };

  get lang(): Lang {
    return (this.translate.currentLang ||
      this.translate.defaultLang ||
      'uz') as Lang;
  }

  changeLang(lang: Lang) {
    this.selectedLanguage = lang;
    sessionStorage.setItem('lang', lang);
  }

  downloadFile(path: string) {
    const link = document.createElement('a');
    link.href = path;
    link.download = '';
    link.click();
  }

  openFile(path: string) {
    window.open(path, '_blank');
  }

  getFileLabel(path: string): string {
    const segments = path.split('/');
    const fileName = segments[segments.length - 1];
    return fileName
      .replace(/\.[^/.]+$/, '')
      .replace(/_/g, ' ')
      .slice(0, 50);
  }

  loadExcel(path: string) {
    fetch(path)
      .then((res) => res.arrayBuffer())
      .then((data) => {
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          range: 4,
          defval: '',
        });

        this.excelData = jsonData;

        if (jsonData.length) {
          this.cols = Object.keys(jsonData[0] as Object).map((key) => ({
            field: key,
            header: key,
          }));
        }
      });
  }

  get timelineItems() {
    return [
      {
        title: 'Salomlashuv',
        text: this.greeting[this.selectedLanguage],
        icon: 'pi pi-volume-up',
        color: '#2f7cf6',
      },
      {
        title: 'Muloqot tillari',
        list: this.languages,
        type: 'language',
        icon: 'pi pi-globe',
        color: '#22c55e',
      },
      {
        title: 'Menu',
        list: this.menu,
        type: 'menu',
        icon: 'pi pi-list',
        color: '#2f7cf6',
      },
    ];
  }
}
