import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  OnInit,
  inject,
  NgZone,
  ViewEncapsulation,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NbIconModule, NbThemeService } from '@nebular/theme';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { NewsApi } from '../../api/news.api';
import { AdsCarouselComponent } from '../../components/ads-carusel/ads-carusel.component';
import { ServicesComponentComponent } from '../services-component/services-component.component';
import { Button } from 'primeng/button';
import { ChartModule } from 'primeng/chart';
import { PerformanceStatsModalComponent } from '../../components/performance-stats-modal/performance-stats-modal.component';
import { NewsCarouselComponent } from '../../components/news-carousel/news-carousel.component';
import { SegmentsComponent } from '../../segments/segments.component';
import { CountUpDirective } from 'ngx-countup';

// import { Dialog } from "primeng/dialog";
// import { SegmentCardsComponent } from "../../shared/segment-cards/segment-cards.component";
// import { SegmentCardsComponent } from "../../shared/segment-cards/segment-cards.component";
// import { Divider } from "primeng/divider";

// import { UzbekistanMapComponent } from '../../components/uzbekistan-map/uzbekistan-map.component';

interface StatItem {
  value: number;
  monthly: number;
  label: string;
  year_period: string;
  /** Oylik raqam boshqa davr uchun bo'lsa (berilmasa statsMonth ko'rsatiladi) */
  monthly_period?: string;
  icon: 'users' | 'services' | 'calls';
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NbIconModule,
    TranslateModule,
    AdsCarouselComponent,
    ServicesComponentComponent,
    Button,
    ChartModule,
    PerformanceStatsModalComponent,
    NewsCarouselComponent,
    SegmentsComponent,
    CountUpDirective,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit, OnDestroy, OnInit {
  private readonly newsApi = inject(NewsApi);
  private readonly translate = inject(TranslateService);
  private readonly zone = inject(NgZone);
  @ViewChild('track', { static: false }) track?: ElementRef<HTMLDivElement>;
  @ViewChild('newsTrack', { static: false })
  newsTrack?: ElementRef<HTMLDivElement>;
  @ViewChild('regionalMap', { static: false })
  regionalMap?: ElementRef<SVGSVGElement>;

  private autoTimer?: any;
  private newsAutoTimer?: any;
  private resizeObserver?: ResizeObserver;

  currentSlide = 0;
  totalSlides = 6;
  menuOpen = false;
  isDark = false;
  facturaLink = 'https://new.soliqservis.uz/factura/login';
  newsData: Array<{ title: string; body: string; image?: string }> = [];
  private newsItems: any[] = [];

  ads: Array<{ image: string; url?: string; id?: number }> = [];
  duplicatedAds: Array<{ image: string; url?: string; id?: number }> = [];
  private originalAds: any[] = [];

  selectedRegion?: { id: string; name: string; address: string };
  private selectedRegionId?: string;

  selectedRegionalInfo?: {
    name: string;
    director: string;
    position: string;
    address: string;
    phones: string[];
    reception: string;
    email?: string;
  };

  mapTooltip = { visible: false, name: '', x: 0, y: 0 };
  private langSub?: Subscription;

  constructor(private themeService: NbThemeService) {}

  @HostListener('window:resize')
  onResize() {
    this.updateCarouselAnimation();
  }

  ngOnInit(): void {
    this.onRegionClick('uz-tk');
    this.langSub = this.translate.onLangChange.subscribe(() => {
      if (this.selectedRegionId) {
        const data = this.getRegionalData(this.selectedRegionId);
        if (data) this.selectedRegionalInfo = data;
      }
      if (this.newsItems.length) {
        this.mapNewsItemsForCurrentLang();
        this.updateNewsSlider();
      }
    });

    this.loadPublicNews();

    this.themeService.onThemeChange().subscribe((t) => {
      this.isDark = t.name === 'dark';
    });
  }

  onRegionClick(regionId: string = 'uz-tk') {
    this.selectedRegionId = regionId;
    const data = this.getRegionalData(regionId);
    if (data) this.selectedRegionalInfo = data;
  }

  private getRegionalData(regionId: string):
    | {
        name: string;
        director: string;
        position: string;
        address: string;
        phones: string[];
        reception: string;
        email?: string;
      }
    | undefined {
    const base = `HOME.REGIONAL_MAP.DATA.${regionId}`;
    const name = this.translate.instant(`${base}.NAME`);
    const director = this.translate.instant(`${base}.DIRECTOR`);
    const position = this.translate.instant(`${base}.POSITION`);
    const address = this.translate.instant(`${base}.ADDRESS`);
    const phone = this.translate.instant(`${base}.PHONE`);
    const reception = this.translate.instant(`${base}.RECEPTION`);
    if (!name || name === `${base}.NAME`) return undefined;
    return {
      name,
      director,
      position,
      address,
      phones: phone ? [phone] : [],
      reception,
    };
  }

  cssUrl(url: string): string {
    return `url('${url}')`;
  }

  onImgError(ev: Event, index: number) {
    const target = ev.target as HTMLImageElement | null;
    if (!target) return;
    const fallback = `https://picsum.photos/seed/news${index}/800/450`;
    target.src = fallback;
  }

  onAdImgError(ev: Event, ad: any) {
    const target = ev.target as HTMLImageElement | null;
    if (!target) return;
    const fallback = `https://picsum.photos/seed/ad${
      ad.id || Math.random()
    }/200/140`;
    target.src = fallback;
  }

  scrollCarousel(direction: number) {
    const el = this.track?.nativeElement;
    if (!el) return;

    // Scroll animatsiyasini vaqtincha to'xtatish
    el.style.animationPlayState = 'paused';

    const cardWidth = this.getCardWidth();
    const gap = 20;
    const step = (cardWidth + gap) * direction * 3; // 3 ta karta bir vaqtda

    el.scrollBy({ left: step, behavior: 'smooth' });

    // 500ms dan keyin animatsiyani qayta tiklash
    // setTimeout(() => {
    //   if (el) {
    //     el.style.animationPlayState = 'running';
    //   }
    // }, 500);
  }

  private getCardWidth(): number {
    if (window.innerWidth >= 1200) return 200;
    if (window.innerWidth >= 768) return 180;
    if (window.innerWidth >= 480) return 150;
    return 130;
  }

  ngAfterViewInit(): void {
    this.startAuto();
    this.setupMapHover();
    this.setupRegionalMap();
    this.setupResizeObserver();
  }

  ngOnDestroy(): void {
    this.stopAuto();
    this.stopNewsAuto();
    this.langSub?.unsubscribe();
    this.resizeObserver?.disconnect();
  }

  private setupResizeObserver() {
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.updateCarouselAnimation();
      });

      if (this.track?.nativeElement) {
        this.resizeObserver.observe(this.track.nativeElement);
      }
    }
  }

  private updateCarouselAnimation() {
    const track = this.track?.nativeElement;
    if (!track || this.originalAds.length === 0) return;

    const adsCount = this.originalAds.length;

    // Faqat tezlikni hisoblaymiz
    const cardWidth = this.getCardWidth();
    const gap = 20;
    const singleSetWidth = (cardWidth + gap) * adsCount;

    // Tezlik 50px/sec
    const animationDuration = singleSetWidth / 50;

    // CSS animatsiya faqat davomiylikni oladi
    track.style.animationDuration = `${animationDuration}s`;
    track.style.animationTimingFunction = `linear`;
    track.style.animationIterationCount = `infinite`;
  }

  private startAuto() {
    this.stopAuto();
    // CSS animatsiyasi bilan ishlayotganimiz uchun interval kerak emas
    // Faqat pause/resume metodlari ishlashi uchun
  }

  private stopAuto() {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = undefined;
    }
  }

  pauseAuto() {
    const track = this.track?.nativeElement;
    if (track) {
      track.style.animationPlayState = 'paused';
    }
  }

  resumeAuto() {
    const track = this.track?.nativeElement;
    if (track) {
      track.style.animationPlayState = 'running';
    }
  }

  // News slider methods
  scrollNewsSlider(direction: number) {
    this.currentSlide += direction;
    if (this.currentSlide < 0) {
      this.currentSlide = this.totalSlides - 1;
    } else if (this.currentSlide >= this.totalSlides) {
      this.currentSlide = 0;
    }
    this.updateNewsSlider();
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.updateNewsSlider();
  }

  private updateNewsSlider() {
    const el = this.newsTrack?.nativeElement;
    if (!el) return;

    const container = el.parentElement as HTMLElement | null;
    const slideWidth = container ? container.clientWidth : el.clientWidth;
    el.style.transform = `translateX(-${this.currentSlide * slideWidth}px)`;

    // Update active states
    const slides = el.querySelectorAll('.news-slide');
    const dots = document.querySelectorAll('.dot');

    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === this.currentSlide);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentSlide);
    });
  }

  private startNewsAuto() {
    this.stopNewsAuto();
    this.newsAutoTimer = setInterval(() => {
      this.scrollNewsSlider(1);
    }, 5000);
  }

  private stopNewsAuto() {
    if (this.newsAutoTimer) {
      clearInterval(this.newsAutoTimer);
      this.newsAutoTimer = undefined;
    }
  }

  private loadPublicNews() {
    this.newsApi.publicListPaged({ page: 1, limit: 10 }).subscribe({
      next: (res: any) => {
        const payload = res?.data || res || {};
        const items = (payload.news || payload.News || []).slice(0, 10);
        this.newsItems = items;
        this.mapNewsItemsForCurrentLang();
        this.updateNewsSlider();
        this.startNewsAuto();
      },
      error: () => {
        this.newsItems = [];
        this.newsData = this.getFallbackNews();
        this.totalSlides = this.newsData.length;
        this.updateNewsSlider();
        this.startNewsAuto();
      },
    });
  }

  private mapNewsItemsForCurrentLang(): void {
    const lang = (this.translate.currentLang || 'ru').toLowerCase();
    this.newsData = (this.newsItems || []).map((n: any, idx: number) => {
      const title =
        n[`title_${lang}`] || n.title_ru || n.title_uz || n.title_en || '';
      const body =
        n[`body_${lang}`] || n.body_ru || n.body_uz || n.body_en || '';
      const image =
        n[`image_${lang}`] ||
        n.image_ru ||
        n.image_uz ||
        n.image_en ||
        `https://picsum.photos/seed/news${idx}/800/450`;
      return { title, body, image };
    });
    this.totalSlides = Math.max(1, Math.min(10, this.newsData.length));
  }

  private isImage(src?: string): boolean {
    if (!src) return false;

    return (
      src.startsWith('data:image/') ||
      /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(src)
    );
  }

  private getFallbackNews(): Array<{
    title: string;
    body: string;
    image?: string;
  }> {
    return [
      {
        title: 'Налоговые льготы: изменения 2025',
        body: 'С 1 января 2025 года вступают в силу новые правила предоставления налоговых льгот...',
        image: 'https://picsum.photos/seed/news1/600/300',
      },
      {
        title: 'ЕНС: ответы на популярные вопросы',
        body: 'Единый налоговый счет упрощает процесс уплаты налогов...',
        image: 'https://picsum.photos/seed/news2/600/300',
      },
      {
        title: 'Электронная подпись: порядок получения',
        body: 'Пошаговая инструкция по получению квалифицированной ЭП...',
        image: 'https://picsum.photos/seed/news3/600/300',
      },
      {
        title: 'Прозрачный бизнес: проверка контрагентов',
        body: 'Новый сервис позволяет проверить надежность партнеров...',
        image: 'https://picsum.photos/seed/news4/600/300',
      },
      {
        title: 'Новая отчётность для ИП',
        body: 'С 2025 года ИП переходят на упрощенную систему отчетности...',
        image: 'https://picsum.photos/seed/news5/600/300',
      },
      {
        title: 'Сроки уплаты налогов в этом месяце',
        body: 'Актуальная информация о сроках уплаты налогов и сборов...',
        image: 'https://picsum.photos/seed/news6/600/300',
      },
    ];
  }

  goToServices() {
    window.open('https://my3.soliq.uz/with-sidebar/services', '_blank');
  }

  goToMarket() {
    ((window.location.href = 'https://my3.soliq.uz/with-sidebar/services'),
      '_blank');
  }

  private setupMapHover(): void {
    const svg = document.querySelector<SVGSVGElement>('section.home-map svg');
    if (!svg) return;
    const regionKeyById: Record<string, string> = {
      'UZB-AN': 'HOME.MAP.REGIONS.UZB-AN',
      'UZB-AS': 'HOME.MAP.REGIONS.UZB-AS',
      'UZB-BU': 'HOME.MAP.REGIONS.UZB-BU',
      'UZB-FA': 'HOME.MAP.REGIONS.UZB-FA',
      'UZB-JI': 'HOME.MAP.REGIONS.UZB-JI',
      'UZB-NG': 'HOME.MAP.REGIONS.UZB-NG',
      'UZB-NW': 'HOME.MAP.REGIONS.UZB-NW',
      'UZB-QA': 'HOME.MAP.REGIONS.UZB-QA',
      'UZB-QR': 'HOME.MAP.REGIONS.UZB-QR',
      'UZB-SA': 'HOME.MAP.REGIONS.UZB-SA',
      'UZB-SI': 'HOME.MAP.REGIONS.UZB-SI',
      'UZB-SU': 'HOME.MAP.REGIONS.UZB-SU',
      'UZB-TK': 'HOME.MAP.REGIONS.UZB-TK',
      'UZB-TO': 'HOME.MAP.REGIONS.UZB-TO',
      'UZB-XO': 'HOME.MAP.REGIONS.UZB-XO',
    };
    const fallbackNameById: Record<string, string> = {
      'UZB-AN': 'Andijan',
      'UZB-AS': 'Karakalpakstan',
      'UZB-BU': 'Bukhara',
      'UZB-FA': 'Fergana',
      'UZB-JI': 'Jizzakh',
      'UZB-NG': 'Namangan',
      'UZB-NW': 'Navoi',
      'UZB-QA': 'Kashkadarya',
      'UZB-QR': 'Karakalpakstan Republic',
      'UZB-SA': 'Samarkand',
      'UZB-SI': 'Syrdarya',
      'UZB-SU': 'Surkhandarya',
      'UZB-TK': 'Tashkent (city)',
      'UZB-TO': 'Tashkent',
      'UZB-XO': 'Khorezm',
    };
    const addressById: Record<string, string> = {
      'UZB-QR': 'г. Нукус, ул. Т.Кайыпбергенова, 23',
      'UZB-NW': 'г. Навои, ул. Галаба, 151а',
      'UZB-XO': 'г. Ургенч, ул. И.Каримова, 121',
      'UZB-BU': 'г. Бухара, ул. Мухаммад Икбола, 14',
      'UZB-JI': 'г. Джизак, ул. Шифокорлар, 50',
      'UZB-SA': 'г. Самарканд, ул. Гагарина, 85-А',
      'UZB-QA': 'г. Карши, ул. И.Каримова, 805',
      'UZB-SU': 'г. Термез, ул. Шукрона, 4',
      'UZB-SI': 'г. Гулистон, ул. И. Каримова, 41',
      'UZB-NG': 'г. Наманган, ул. A.Навои, 32',
      'UZB-FA': 'г. Фергана, ул. Шодиёна, 75',
      'UZB-AN': 'г. Андижан, ул. А. Навои, 37',
      'UZB-TK': 'Шайхантахурский район, ул. Абая, 4',
    };
    const show = (e: MouseEvent, name: string) => {
      const container = (e.currentTarget as SVGElement).closest(
        '.map-container',
      ) as HTMLElement | null;
      const bounds = container?.getBoundingClientRect();
      const x = e.clientX - (bounds?.left ?? 0);
      const y = e.clientY - (bounds?.top ?? 0) - 8;
      this.zone.run(() => {
        this.mapTooltip = { visible: true, name, x, y };
      });
    };
    const hide = () => {
      this.zone.run(() => {
        this.mapTooltip.visible = false;
      });
    };
    svg.querySelectorAll('path[id^="UZB-"]').forEach((p) => {
      const id = p.getAttribute('id') || '';
      p.addEventListener('mousemove', (ev) => {
        const key = regionKeyById[id] || '';
        const t = key ? this.translate.instant(key) : '';
        const nm = !t || t === key ? fallbackNameById[id] || id : t;
        p.classList.add('selected');
        p.setAttribute('aria-label', nm);
        show(ev as MouseEvent, nm);
      });
      p.addEventListener('mouseleave', () => {
        p.classList.remove('selected');
        hide();
      });
      p.addEventListener('click', () => {
        const key = regionKeyById[id] || '';
        const t = key ? this.translate.instant(key) : '';
        const nm = !t || t === key ? fallbackNameById[id] || id : t;
        const address = addressById[id] || '';
        svg
          .querySelectorAll('path[id^="UZB-"]')
          .forEach((el) => el.classList.remove('region-active'));
        p.classList.add('region-active');
        this.zone.run(() => {
          this.selectedRegion = { id, name: nm, address };
        });
      });
      p.setAttribute('tabindex', '0');
      p.setAttribute('role', 'img');
    });

    // City markers (e.g., Tashkent dot)
    svg.querySelectorAll('g.city-marker').forEach((g) => {
      const id = (g as SVGGElement).getAttribute('data-id') || '';
      g.addEventListener('mousemove', (ev) => {
        const key = regionKeyById[id] || '';
        const t = key ? this.translate.instant(key) : '';
        const nm = !t || t === key ? fallbackNameById[id] || id : t;
        show(ev as MouseEvent, nm);
      });
      g.addEventListener('mouseleave', () => {
        hide();
      });
      g.addEventListener('click', () => {
        const key = regionKeyById[id] || '';
        const t = key ? this.translate.instant(key) : '';
        const nm = !t || t === key ? fallbackNameById[id] || id : t;
        const address = addressById[id] || '';
        // highlight corresponding path if exists
        svg
          .querySelectorAll('path[id^="UZB-"]')
          .forEach((el) => el.classList.remove('region-active'));
        const regionPath = svg.querySelector(
          `path#${id}`,
        ) as SVGPathElement | null;
        if (regionPath) regionPath.classList.add('region-active');
        this.zone.run(() => {
          this.selectedRegion = { id, name: nm, address };
        });
      });
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'img');
      g.setAttribute('aria-label', id);
    });
  }

  googleMapsLink(address: string): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      address,
    )}`;
  }

  yandexMapsLink(address: string): string {
    return `https://yandex.uz/maps/?text=${encodeURIComponent(address)}`;
  }

  closeRegion() {
    this.selectedRegion = undefined;
  }

  private setupRegionalMap(): void {
    setTimeout(() => {
      const svg = this.regionalMap?.nativeElement;
      if (!svg) return;

      svg.querySelectorAll('path[id^="uz-"]').forEach((p) => {
        const id = p.getAttribute('id') || '';
        p.addEventListener('click', () => {
          const data = this.getRegionalData(id);
          if (data) {
            this.zone.run(() => {
              this.selectedRegionalInfo = data;
            });
          }
        });
        (p as SVGPathElement).style.cursor = 'pointer';
      });
    }, 100);
  }

  closeRegionalInfo() {
    this.selectedRegionalInfo = undefined;
  }

  closeMenuOnNavigate() {
    this.menuOpen = false;
  }

  showStatsModal = false;

  openStats() {
    this.showStatsModal = true;
  }

  closeStats() {
    this.showStatsModal = false;
  }

  /** Oylik ko'rsatkichlar qaysi oy uchun (stats[].monthly bilan birga yangilanadi) */
  statsMonth = 'MONTHS.october';

  stats: StatItem[] = [
    {
      value: 804071,
      label: 'HOME.STATS.E_INVOICE_USERS',
      year_period: 'HOME.STATS.year_period1',
      icon: 'users',
      monthly: 894343,
      monthly_period: 'HOME.STATS.month_period_oct',
    },
    {
      value: 589806,
      label: 'HOME.STATS.REGIONAL_SERVICES',
      year_period: 'HOME.STATS.year_period',
      icon: 'services',
      monthly: 61032,
      monthly_period: 'HOME.STATS.month_period_oct',
    },
    {
      value: 946760,
      label: 'HOME.STATS.CALLS_TOTAL',
      year_period: 'HOME.STATS.year_period',
      icon: 'calls',
      monthly: 64119,
      monthly_period: 'HOME.STATS.month_period_oct',
    },
  ];

  countOptions = {
    duration: 7,
    separator: ' ',
    enableScrollSpy: true,
  };

  storeLinkTaxfree: string = 'https://soliqservis.taplink.ws/?from=qr';

  RESOURCES = {
    label: 'Privacy Policy',
    link: 'https://cdn.soliqservis.uz/service/qr-code/abfbbfaf-f109-4288-af1a-3ffa8dd429dd.png',
  };
  resources = this.RESOURCES;
}
