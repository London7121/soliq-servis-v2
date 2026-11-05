import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { LocationModel } from '../../models/location.model';
import { LocationService } from '../../services/location.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

type LanguageKey = 'uz' | 'ru' | 'en';

interface RegionChip {
  name: string;
  count: number;
}

interface RegionGroup {
  region: string;
  items: LocationModel[];
  /** Vakant bo'lmagan xodimlar soni */
  staff: number;
}

@Component({
  selector: 'app-region-data',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './region-data.component.html',
  styleUrls: ['./region-data.component.css'],
})
export class RegionDataComponent implements OnInit, OnDestroy {
  currentLanguage: LanguageKey = 'uz';

  /** '' — barcha hududlar */
  selectedRegion = '';
  selectedDistrict = '';
  query = '';

  regionChips: RegionChip[] = [];
  districts: string[] = [];
  groups: RegionGroup[] = [];
  resultCount = 0;

  stats = { regions: 0, staff: 0, districts: 0 };

  /** Nusxa olingan ichki raqam (bir zum "Nusxa olindi" ko'rsatish uchun) */
  copiedPhone: string | null = null;

  private all: LocationModel[] = [];
  private langSub?: Subscription;
  private copiedTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private locationService: LocationService,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.all = this.locationService.getAll();
    this.currentLanguage = (this.translate.currentLang as LanguageKey) || 'uz';
    this.langSub = this.translate.onLangChange.subscribe((event) => {
      this.currentLanguage = event.lang as LanguageKey;
      // Hudud nomlari tilga bog'liq — tanlov qayta boshlanadi
      this.selectedRegion = '';
      this.selectedDistrict = '';
      this.refresh();
    });
    this.refresh();
  }

  ngOnDestroy(): void {
    this.langSub?.unsubscribe();
    if (this.copiedTimer) clearTimeout(this.copiedTimer);
  }

  // =========================
  // FILTRLAR
  // =========================

  selectRegion(region: string): void {
    this.selectedRegion = this.selectedRegion === region ? '' : region;
    this.selectedDistrict = '';
    this.refresh();
  }

  onDistrictChange(): void {
    this.applyFilters();
  }

  onQueryChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.query = '';
    this.selectedRegion = '';
    this.selectedDistrict = '';
    this.refresh();
  }

  private refresh(): void {
    const byRegion = new Map<string, number>();
    for (const item of this.all) {
      const region = this.region(item);
      byRegion.set(region, (byRegion.get(region) || 0) + (this.isVacant(item) ? 0 : 1));
    }
    this.regionChips = [...byRegion].map(([name, count]) => ({ name, count }));

    const people = this.all.filter((i) => !this.isVacant(i));
    this.stats = {
      regions: byRegion.size,
      staff: new Set(people.map((i) => this.name(i))).size,
      districts: new Set(this.all.filter((i) => !this.isHead(i)).map((i) => this.region(i) + '|' + this.district(i))).size,
    };

    this.districts = this.selectedRegion
      ? [...new Set(this.all.filter((i) => this.region(i) === this.selectedRegion && !this.isHead(i)).map((i) => this.district(i)))]
      : [];
    this.applyFilters();
  }

  private applyFilters(): void {
    const q = normalize(this.query);
    const filtered = this.all.filter((item) => {
      if (this.selectedRegion && this.region(item) !== this.selectedRegion) return false;
      if (this.selectedDistrict && this.district(item) !== this.selectedDistrict) return false;
      if (!q) return true;
      // Ism har uch tilda, tuman va ichki raqam bo'yicha qidiriladi
      const haystack = [item.fullname_uz, item.fullname_ru, item.fullname_en, item.fullname, this.district(item), this.region(item), item.phone].join(' ');
      return normalize(haystack).includes(q);
    });

    const groups = new Map<string, LocationModel[]>();
    for (const item of filtered) {
      const region = this.region(item);
      if (!groups.has(region)) groups.set(region, []);
      groups.get(region)!.push(item);
    }
    this.groups = [...groups].map(([region, items]) => ({
      region,
      // Bo'lim rahbari birinchi, vakant o'rinlar oxirida
      items: [...items].sort((a, b) => rank(this, a) - rank(this, b)),
      staff: items.filter((i) => !this.isVacant(i)).length,
    }));
    this.resultCount = filtered.length;
  }

  // =========================
  // KARTA YORDAMCHILARI
  // =========================

  isHead(item: LocationModel): boolean {
    return (item.district_uz || '').startsWith('Bo‘lim') || !!item.worker_uz;
  }

  isVacant(item: LocationModel): boolean {
    return /vakant|vacant|вакант/i.test(item.fullname_uz || item.fullname || '');
  }

  initials(item: LocationModel): string {
    return this.name(item)
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join('');
  }

  name(item: LocationModel): string {
    return this.pick(item, 'fullname');
  }

  district(item: LocationModel): string {
    return this.pick(item, 'district');
  }

  role(item: LocationModel): string {
    return this.isHead(item) ? this.pick(item, 'worker') || this.district(item) : this.district(item);
  }

  address(item: LocationModel): string {
    return this.pick(item, 'address');
  }

  phone(item: LocationModel): string {
    return (item.phone || '').trim();
  }

  trackById = (_: number, item: LocationModel) => item.id;
  trackByRegion = (_: number, group: RegionGroup) => group.region;

  // Ichki raqamga markaziy raqam orqali: "," — ulangandan keyin pauza, so'ng ichki raqam teriladi
  callPhone(item: LocationModel): void {
    const ext = this.phone(item);
    if (ext) {
      window.open(`tel:+998${item.internal_phone || '712029898'},${ext}`, '_self');
    }
  }

  openInMaps(item: LocationModel): void {
    if (item?.map) {
      window.open(item.map, '_blank');
    }
  }

  copyPhone(item: LocationModel): void {
    const ext = this.phone(item);
    if (!ext || !navigator.clipboard) return;
    navigator.clipboard.writeText(ext).then(() => {
      this.copiedPhone = ext;
      if (this.copiedTimer) clearTimeout(this.copiedTimer);
      this.copiedTimer = setTimeout(() => (this.copiedPhone = null), 1500);
    });
  }

  private region(item: LocationModel): string {
    return this.pick(item, 'region');
  }

  private pick(item: LocationModel, field: 'region' | 'district' | 'fullname' | 'address' | 'worker'): string {
    const localized = (item as unknown as Record<string, string | undefined>)[`${field}_${this.currentLanguage}`];
    return (localized ?? (item as unknown as Record<string, string | undefined>)[field] ?? '').trim();
  }
}

function rank(c: RegionDataComponent, item: LocationModel): number {
  if (c.isHead(item)) return 0;
  return c.isVacant(item) ? 2 : 1;
}

/** Qidiruv uchun: katta-kichik harf, tutuq belgilari va x/h farqi hisobga olinmaydi */
function normalize(s: string): string {
  return (s || '')
    .toLowerCase()
    .replace(/[‘’ʻʼ`'´"]/g, '')
    .replace(/h/g, 'x')
    .replace(/\s+/g, ' ')
    .trim();
}
