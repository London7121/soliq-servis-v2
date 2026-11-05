import {
  Component,
  inject,
  ElementRef,
  ViewChild,
  AfterViewInit,
  HostListener,
  OnInit,
  OnDestroy,
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';

import { LanguageService, AppLanguage } from '../../services/language.service';

import { ThemeService } from '../../services/theme.service';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { NbIconModule } from '@nebular/theme';

import { filter, Subscription } from 'rxjs';

import { NavbarClockComponent } from '../../components/navbar-clock/navbar-clock.component';

import { MatIconModule } from '@angular/material/icon';

import { Select } from 'primeng/select';

import { FormsModule } from '@angular/forms';

import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { ProductAndServicesApi } from '../../api/productAndServices/product-and-services.api';
import { ServiceItem } from '../../models/product-and-services.model';
import { LocalizationService } from '../../services/localization.service';

interface ServiceMenuItem {
  id: string;
  title: string;
  tag: string;
  tagClass: 'paid' | 'free';
}

@Component({
  selector: 'app-header',
  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    TranslateModule,
    NbIconModule,
    NavbarClockComponent,
    MatIconModule,
    Select,
    FormsModule,
    OverlayBadgeModule,
  ],

  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements AfterViewInit, OnInit, OnDestroy {
  @ViewChild('headerRef', {
    static: true,
  })
  headerRef!: ElementRef<HTMLElement>;

  // =========================
  // INJECTS
  // =========================

  private router = inject(Router);

  private langService = inject(LanguageService);
  private localizationService = inject(LocalizationService);

  private translate = inject(TranslateService);

  private themeService = inject(ThemeService);

  private servicesApi = inject(ProductAndServicesApi);

  // =========================
  // SUBSCRIPTIONS
  // =========================

  private langSub?: Subscription;

  private routerSub?: Subscription;

  private logoInterval?: ReturnType<typeof setInterval>;

  // =========================
  // MENU
  // =========================

  menuOpen = false;

  // =========================
  // SERVICES DROPDOWN
  // =========================

  servicesMenu: ServiceMenuItem[] = [];
  servicesMenuLoading = false;
  servicesMenuError = false;

  // =========================
  // LANGUAGE
  // =========================

  lang: AppLanguage = this.langService.getLang();

  languages: Array<{
    code: AppLanguage;
    label: string;
    flag: string;
  }> = [
    {
      code: 'uz',
      label: 'UZ',
      flag: '🇺🇿',
    },

    {
      code: 'ru',
      label: 'RU',
      flag: '🇷🇺',
    },

    {
      code: 'en',
      label: 'EN',
      flag: '🇬🇧',
    },
  ];

  // =========================
  // THEME
  // =========================

  theme$ = this.themeService.theme$;

  // =========================
  // LANGUAGE SYNC
  // =========================

  private syncLangWithUrl(): void {
    const firstSegment = this.router.url.split('/')[1];

    if (firstSegment === 'en') {
      this.setActiveLang('en');

      return;
    }

    const savedLang = this.langService.getLang();

    // EN = Tax-Free sayti; asosiy saytga qaytilganda EN'dan oldingi til tiklanadi
    this.setActiveLang(savedLang === 'en' ? langBeforeEn() : savedLang);
  }

  private setActiveLang(lang: AppLanguage): void {
    this.lang = lang;

    this.translate.use(lang);

    this.langService.setLang(lang);
  }

  private mapToMenuItem(item: ServiceItem): ServiceMenuItem {
    const isFree = item.kind === 'free';
    return {
      id: String(item.id),
      title: item.name_uz,
      tag: isFree ? 'Bepul' : 'Pullik',
      tagClass: isFree ? 'free' : 'paid',
    };
  }

  private loadServicesMenu(): void {
    this.servicesMenuLoading = true;
    this.servicesMenuError = false;

    this.servicesApi.listPublic({ page: 1, limit: 50 }).subscribe({
      next: (res) => {
        this.servicesMenu = res.data.services.map((item) =>
          this.mapToMenuItem(item),
        );
        this.servicesMenuLoading = false;
      },
      error: (err) => {
        console.error('Xato:', err); // ⬅️ vaqtincha
        this.servicesMenuLoading = false;
        this.servicesMenuError = true;
      },
    });
  }

  // =========================
  // NAVIGATE TO SERVICE
  // =========================

  navigateToService(id: string): void {
    this.closeMenuOnNavigate();

    this.router.navigate(['/services/product-and-services'], {
      fragment: id,
    });
  }

  // =========================
  // CALENDAR
  // =========================

  openCalendar(): void {
    window.open(
      'https://cdn.soliqservis.uz/service/clndr-noyabr/b4659d36-f34c-4d8d-a0e9-07133fcb3542.pdf',
      '_blank',
    );
  }

  // =========================
  // INIT
  // =========================

  ngOnInit(): void {
    this.syncLangWithUrl();
    this.loadServicesMenu();

    // Language change

    this.langSub = this.translate.onLangChange.subscribe((ev) => {
      this.lang = ev.lang as AppLanguage;
    });

    // Logo animation

    this.logoInterval = setInterval(() => {
      const el = document.querySelector('.logo-img');

      if (!el) {
        return;
      }

      el.classList.remove('rotate-once');

      void (el as HTMLElement).offsetWidth;

      el.classList.add('rotate-once');
    }, 2800);

    // Router change

    this.routerSub = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.syncLangWithUrl();

        this.closeMenuOnNavigate();
      });
  }

  // =========================
  // AFTER VIEW INIT
  // =========================

  ngAfterViewInit(): void {
    this.updateHeaderOffset();
  }

  // =========================
  // DESTROY
  // =========================

  ngOnDestroy(): void {
    this.langSub?.unsubscribe();

    this.routerSub?.unsubscribe();

    if (this.logoInterval) {
      clearInterval(this.logoInterval);
    }
  }

  // =========================
  // WINDOW RESIZE
  // =========================

  @HostListener('window:resize')
  onResize(): void {
    this.updateHeaderOffset();
  }

  private updateHeaderOffset(): void {
    try {
      const h = this.headerRef?.nativeElement?.offsetHeight || 0;

      document.documentElement.style.setProperty('--header-offset', `${h}px`);
    } catch {}
  }

  // =========================
  // LOGIN
  // =========================

  goLogin(): void {
    this.router.navigate(['/login']);
  }

  // =========================
  // RELOAD / HOME
  // =========================

  reload(): void {
    this.router.navigate(['/']);
  }

  // =========================
  // LANGUAGE
  // =========================

  setLang(lang: AppLanguage): void {
    // this.lang bu yerda ngModel tufayli allaqachon yangi qiymatda — oldingisi langService'da
    const prevLang = this.langService.getLang();
    if (lang === 'en' && prevLang !== 'en') rememberLangBeforeEn(prevLang);

    this.langService.setLang(lang);
    this.localizationService.setLang(lang);

    this.translate.use(lang);

    this.lang = lang;

    const isEnRoute =
      this.router.url === '/en' || this.router.url.startsWith('/en/');

    if (lang === 'en') {
      if (!isEnRoute) {
        this.router.navigateByUrl('/en');
      }

      return;
    }

    if (isEnRoute) {
      this.router.navigateByUrl('/');
    }
  }

  // =========================
  // MOBILE MENU
  // =========================

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenuOnNavigate(): void {
    this.menuOpen = false;
  }

  // =========================
  // THEME
  // =========================

  toggleTheme(): void {
    this.themeService.toggle();
  }

  // =========================
  // ADMIN
  // =========================

  isAdmin(): boolean {
    return this.themeService.onAdmin;
  }
}

const LANG_BEFORE_EN_KEY = 'lang_before_en';

function rememberLangBeforeEn(lang: AppLanguage): void {
  try {
    sessionStorage.setItem(LANG_BEFORE_EN_KEY, lang);
  } catch {}
}

function langBeforeEn(): AppLanguage {
  try {
    const saved = sessionStorage.getItem(LANG_BEFORE_EN_KEY);
    if (saved === 'ru' || saved === 'uz') return saved;
  } catch {}
  return 'uz';
}
