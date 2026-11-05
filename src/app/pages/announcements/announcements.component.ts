import { LinkifyPipe } from './../../pipes/linkify.pipe';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DividerModule } from 'primeng/divider';
import { PanelModule } from 'primeng/panel';
import { Dialog } from 'primeng/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
// import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { VacancyApi, VacancyDto } from '../../api/vacancy.api';
import { Router } from '@angular/router';
import { Region, UZBEKISTAN_REGIONS } from '../../others/region-data';
import { TableModule } from 'primeng/table';

type Lang = 'uz' | 'ru' | 'en';

type I18nText = {
  uz: string;
  ru: string;
  en: string;
};
interface appObject {
  nameApp: string;
  url: string;
}

type TagSeverity =
  | 'success'
  | 'info'
  | 'warn'
  | 'danger'
  | 'secondary'
  | 'contrast';

type AnnouncementType = 'job' | 'news' | 'info';

type RegionDistrict = {
  id: number;
  name: I18nText;
};

type RegionDataItem = {
  id: number;
  name: I18nText;
  districts: RegionDistrict[];
};

interface Announcement {
  id: number;
  type: AnnouncementType;
  expired?: boolean;
  expireDate?: string;
  region?: I18nText;
  moreData?: I18nText;
  apps?: appObject[];
  typeWork?: I18nText;
  regionsData?: RegionDataItem[];

  title: I18nText;
  subtitle?: I18nText;
  description?: I18nText;

  tasks?: I18nText[];
  requirements?: I18nText[];
  basic_functions?: I18nText[];
  benefits?: I18nText[];

  anothers?: I18nText[];

  image?: string;
  email?: boolean;

  locations?: { name: I18nText; count: number }[];

  date: string;
}

export const ANNOUNCEMENT_TAGS: Record<
  AnnouncementType,
  { label: I18nText; severity: TagSeverity; icon: string }
> = {
  job: {
    label: {
      uz: 'Vakansiya',
      ru: 'Вакансия',
      en: 'Vacancy',
    },
    severity: 'success',
    icon: 'pi pi-briefcase',
  },
  info: {
    label: {
      uz: 'E’lon',
      ru: 'Объявление',
      en: 'Announcement',
    },
    severity: 'info',
    icon: 'pi pi-info-circle',
  },
  news: {
    label: {
      uz: 'Yangilik',
      ru: 'Новость',
      en: 'News',
    },
    severity: 'secondary',
    icon: 'pi pi-megaphone',
  },
};

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    TagModule,
    DividerModule,
    PanelModule,
    Dialog,
    LinkifyPipe,
    TranslateModule,
    // Select,
    FormsModule,
    TableModule,
  ],
  templateUrl: './announcements.component.html',
  styleUrl: './announcements.component.css',
})

export class AnnouncementsComponent {
  imageDialogVisible = false;
  selectedImage: string | null = null;
  vacancies: Announcement[] = [];
  selectedAnnouncement: Announcement | null = null;
  selectedType: AnnouncementType | null = null;
  detailsDialogVisible = false;
  allAnnouncements: Announcement[] = [];
  announcements: Announcement[] = [];
  loading = false;
  page = 1;
  limit = 100;
  constructor(
    private translate: TranslateService,
    private vacancyApi: VacancyApi,
    private router: Router,
  ) {}

  regions: Region[] = UZBEKISTAN_REGIONS;

  loadVacancies() { 
    this.loading = true;

    this.vacancyApi
      .publicList({ page: this.page, limit: this.limit })
      .subscribe({
        next: (res: any) => {

          const rows = Array.isArray(res?.data?.vacancies) ? res.data.vacancies : [];

          this.allAnnouncements = rows
            .filter((row: any) => row?.is_public)
            .map((row: any) => this.mapRowToAnnouncement(row));

          this.filterAnnouncements();
          this.loading = false;
        },
        error: (err: any) => {
          console.error('LOAD ERROR:', err);
          this.loading = false;
          this.allAnnouncements = [];
          this.announcements = [];
        },
      });
  }

  get lang(): Lang {
    return (this.translate.currentLang ||
      this.translate.defaultLang ||
      'uz') as Lang;
  }

  typeOptions = [
    { label: 'Barchasi', value: null },
    { label: 'Vakansiya', value: 'job' },
    { label: 'E’lon', value: 'info' },
  ];

  ngOnInit() {
    this.loadVacancies();
  }

  private isI18nText(value: any): value is I18nText {
    return (
      value &&
      typeof value === 'object' &&
      typeof value.uz === 'string' &&
      typeof value.ru === 'string' &&
      typeof value.en === 'string'
    );
  }

  private toI18n(value: any, fallback = ''): I18nText {
    if (this.isI18nText(value)) {
      return value;
    }

    if (typeof value === 'string') {
      return {
        uz: value,
        ru: value,
        en: value,
      };
    }

    return {
      uz: fallback,
      ru: fallback,
      en: fallback,
    };
  }

  private toI18nArray(value: any): I18nText[] {
    if (!Array.isArray(value)) return [];
    return value.map((item) => this.toI18n(item)).filter(Boolean);
  }

  private isUrl(value: any): boolean {
    return typeof value === 'string' && /^https?:\/\//i.test(value);
  }

  private normalizeApps(apps: any): appObject[] {
    if (!Array.isArray(apps)) return [];

    return apps
      .map((app) => {
        const url = app?.url;
        const nameApp = app?.nameApp;

        // normal holat
        if (this.isUrl(url)) {
          return {
            url,
            nameApp: typeof nameApp === 'string' ? nameApp : 'Fayl',
          };
        }

        // ba'zi datalarda url va nameApp almashib ketgan
        if (this.isUrl(nameApp)) {
          return {
            url: nameApp,
            nameApp: typeof url === 'string' ? url : 'Fayl',
          };
        }

        return null;
      })
      .filter((item): item is appObject => !!item);
  }

  private toRegionsData(value: any): RegionDataItem[] {
    if (!Array.isArray(value)) return [];

    return value.map((region: any) => ({
      id: Number(region?.id ?? 0),
      name: this.toI18n(region?.name),
      districts: Array.isArray(region?.districts)
        ? region.districts.map((district: any) => ({
            id: Number(district?.id ?? 0),
            name: this.toI18n(district?.name),
          }))
        : [],
    }));
  }

  private mapRowToAnnouncement(row: any): Announcement {
    const info = row?.info ?? {};

    return {
      id: row?.id ?? 0,
      type:
        info?.type === 'job' || info?.type === 'news' || info?.type === 'info'
          ? info.type
          : 'info',

      expired: !!info?.expired,
      expireDate:
        typeof info?.expireDate === 'string' ? info.expireDate : undefined,

      title: this.toI18n(info?.title ?? row?.title ?? ''),
      subtitle: info?.subtitle ? this.toI18n(info.subtitle) : undefined,
      description: this.toI18n(info?.description ?? row?.description ?? ''),

      region: info?.region ? this.toI18n(info.region) : undefined,
      regionsData: this.toRegionsData(info?.regionsData ?? row?.regionsData),
      moreData: info?.moreData ? this.toI18n(info.moreData) : undefined,
      typeWork: info?.typeWork ? this.toI18n(info.typeWork) : undefined,

      tasks: this.toI18nArray(info?.tasks),
      requirements: this.toI18nArray(info?.requirements),
      basic_functions: this.toI18nArray(info?.basic_functions),
      benefits: this.toI18nArray(info?.benefits),
      anothers: this.toI18nArray(info?.anothers),

      apps: this.normalizeApps(info?.apps),
      image: typeof info?.image === 'string' ? info.image : undefined,
      email: !!info?.email,

      locations: Array.isArray(info?.locations)
        ? info.locations.map((loc: any) => ({
            name: this.toI18n(loc?.name),
            count: Number(loc?.count ?? 0),
          }))
        : [],

      date:
        typeof info?.date === 'string' ? info.date : (row?.created_at ?? ''),
    };
  }

  filterAnnouncements(): void {
    if (!this.selectedType) {
      this.announcements = [...this.allAnnouncements];
      return;
    }

    this.announcements = this.allAnnouncements.filter(
      (a) => a.type === this.selectedType,
    );
  }

  openDetails(a: Announcement) {
    this.selectedAnnouncement = a;
    this.detailsDialogVisible = true;
  }

  applyNow(a: Announcement) {
    this.router.navigate(['announcements/vacancy-apply', a.id], {
      state: {
        vacancyId: a.id,
        title: a.title,
        subtitle: a.subtitle,
      },
    });
  }

  openImage(image: string) {
    this.selectedAnnouncement = {
      ...this.selectedAnnouncement!,
      image,
    };
    this.detailsDialogVisible = true;
  }

  TAGS = ANNOUNCEMENT_TAGS;

  parseText(text: string) {
    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;

    return text.split(urlRegex).map((part) => {
      if (urlRegex.test(part)) {
        return {
          type: 'link',
          value: part.startsWith('http') ? part : `https://${part}`,
          label: part,
        };
      }

      return {
        type: 'text',
        value: part,
      };
    });
  }

  formatRegion(value: string): string {
    return value
      ? value
          .split(',')
          .map((v) => v.trim())
          .join(',  ')
      : '';
  }

  formatPhoneLink(text: string): string {
    return text.replace(
      /(\+?\d[\d\s()-]{5,}\d)/g,
      '<a href="tel:$1" style="color: inherit; text-decoration: underline;">$1</a>',
    );
  }

  openFile(url: string | any) {
    window.open(url, '_blank');
  }

}
