import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

type Lang = 'uz' | 'ru' | 'en';
type Region = 'tashkent' | 'regions';
type Localized = Record<Lang, string>;
/** true — tarifga kiradi, false — kirmaydi, Localized — miqdor bilan ("10 tagacha") */
type Coverage = boolean | Localized;

interface Tier {
  key: string;
  name: Localized;
  /** oyiga, so'mda; null — kelishilgan holda */
  price: Record<Region, number | null>;
}

interface Service {
  name: Localized;
  tiers: Record<string, Record<Region, Coverage>>;
}

interface TariffData {
  tiers: Tier[];
  services: Service[];
  negotiable: { name: Localized }[];
}

/**
 * «Soliq-servis» AJ buxgalteriya xizmatlari tariflari.
 * Ma'lumot: assets/data/accounting-tariffs.json (direktor tasdiqlagan, sentabr 2026).
 * Narx ham, tarifga kiradigan xizmatlar ham hududga (Toshkent / boshqa hududlar) bog'liq.
 */
@Component({
  selector: 'app-accounting-tariffs',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './accounting-tariffs.component.html',
  styleUrl: './accounting-tariffs.component.css',
})
export class AccountingTariffsComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);

  /** Taqqoslashda ajratib ko'rsatiladigan tarif */
  readonly recommendedKey = 'komfort';

  data: TariffData | null = null;
  lang: Lang = 'uz';
  region: Region = 'tashkent';
  selectedKey = this.recommendedKey;
  query = '';

  ngOnInit(): void {
    this.lang = this.toLang(this.translate.currentLang);
    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((e) => (this.lang = this.toLang(e.lang)));

    this.http
      .get<TariffData>('assets/data/accounting-tariffs.json')
      .subscribe((d) => (this.data = d));
  }

  private toLang(l: string | undefined): Lang {
    return l === 'ru' || l === 'en' ? l : 'uz';
  }

  t(text: Localized): string {
    return text[this.lang] || text.uz;
  }

  coverage(service: Service, tierKey: string): Coverage {
    return service.tiers[tierKey]?.[this.region] ?? false;
  }

  isText(c: Coverage): c is Localized {
    return typeof c === 'object';
  }

  includedCount(tierKey: string): number {
    return this.data?.services.filter((s) => this.coverage(s, tierKey) !== false).length ?? 0;
  }

  formatPrice(value: number): string {
    return value.toLocaleString('ru-RU').replace(/ /g, ' ');
  }

  get selectedTier(): Tier | undefined {
    return this.data?.tiers.find((t) => t.key === this.selectedKey);
  }

  /** Qidiruv bo'yicha filtrlangan xizmatlar (jadval uchun) */
  get filteredServices(): Service[] {
    const q = this.query.trim().toLowerCase();
    const list = this.data?.services ?? [];
    return q ? list.filter((s) => this.t(s.name).toLowerCase().includes(q)) : list;
  }

  /** Telefon ko'rinishi: tanlangan tarifga kiradigan / kirmaydigan xizmatlar */
  get includedInSelected(): Service[] {
    return this.filteredServices.filter((s) => this.coverage(s, this.selectedKey) !== false);
  }

  get excludedFromSelected(): Service[] {
    return this.filteredServices.filter((s) => this.coverage(s, this.selectedKey) === false);
  }

  /** Jadvalda tartib raqami (filtrsiz ro'yxatdagi o'rni) */
  serviceNo(service: Service): number {
    return (this.data?.services.indexOf(service) ?? 0) + 1;
  }

  selectTier(key: string): void {
    this.selectedKey = key;
  }

  onSearch(event: Event): void {
    this.query = (event.target as HTMLInputElement).value;
  }
}
