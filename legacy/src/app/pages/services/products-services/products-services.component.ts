import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren,
  inject,
} from '@angular/core';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
} from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageService } from 'primeng/api';

import { ProductAndServicesApi } from '../../../api/productAndServices/product-and-services.api';
import {
  GovLink,
  ServiceCardVM,
  ServiceItem,
} from '../../../models/product-and-services.model';
import { Toast } from 'primeng/toast';
import { LocalizationService } from '../../../services/localization.service';
import { OrderServiceModalComponent } from '../../../components/order-service-modal/order-service-modal.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Image } from "primeng/image";

@Component({
  selector: 'app-products-services',
  imports: [
    NgFor,
    NgIf,
    RouterLink,
    DialogModule,
    ButtonModule,
    SkeletonModule,
    FormsModule,
    Toast,
    OrderServiceModalComponent,
    TranslateModule,
    Image
],
  providers: [MessageService],
  templateUrl: './products-services.component.html',
  styleUrl: './products-services.component.css',
})
export class ProductsServicesComponent implements OnInit, OnDestroy {
  private readonly api = inject(ProductAndServicesApi);
  private readonly messageService = inject(MessageService);
  private readonly localizationService = inject(LocalizationService);

  @ViewChildren('sectionCard') sectionCards!: QueryList<
    ElementRef<HTMLElement>
  >;
  @ViewChild('contentScroll') contentScroll!: ElementRef<HTMLElement>;

  activeSectionId = '';

  services: ServiceCardVM[] = [];
  loading = false;
  loadError = false;

  // --- Modal state ---
  orderModalOpen = false;
  govModalOpen = false;
  selectedService: ServiceCardVM | null = null;
  callbackPhone = '';
  submitting = false;

  callbackPhoneTouched = false;


  private scrollHandler = () => this.updateActiveSection();
  private isProgrammaticScroll = false;
  private programmaticScrollTimeout: any;
  private routerSub?: Subscription;
  private viewInitialized = false;

  private rawServices: ServiceItem[] = [];
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.loadServices();

    this.localizationService.lang$.subscribe(() => {
      if (!this.rawServices.length) {
        return;
      }

      this.services = this.rawServices.map((service) =>
        this.mapToCard(service),
      );
    });
  }

  loadServices(): void {
    this.loading = true;
    this.loadError = false;

    this.api.listPublic({ page: 1, limit: 50 }).subscribe({
      next: (res) => {
        this.rawServices = res.data.services;

        this.services = this.rawServices.map((s) => this.mapToCard(s));

        this.loading = false;

        setTimeout(() => {
          if (this.services.length) {
            this.activeSectionId = this.services[0].id;
          }

          if (this.viewInitialized) {
            this.setupAfterData();
          }
        });
      },

      error: () => {
        this.loading = false;
        this.loadError = true;
      },
    });
  }

  private mapToCard(item: ServiceItem): ServiceCardVM {
    const isFree = item.kind === 'free';

    const localized = this.localizationService.localize(item);

    return {
      id: String(item.id),
      icon: item.image ? item.image : '🧾',

      badgeText: isFree ? 'Bepul' : 'Pullik xizmat',
      badgeClass: isFree ? 'free' : 'paid',

      title: localized.name,

      email: item.contact_email,
      phone: item.contact_phone,
      ip_phone: item.ip_phone,

      description: localized.description,

      advantages: (localized.advantages || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),

      requirements: localized.requirements,

      priceLabel: 'Narx / tarif',
      priceValue: localized.price,

      audienceLabel: 'Kimlar uchun',
      audienceValue: localized.audience,

      primaryButtonLabel: isFree ? 'Buyurtma berish' : 'Buyurtma berish',

      procurementUrl: item.procurement_url,
    };
  }


  get selectedGovLinks(): GovLink[] {
    if (!this.selectedService?.procurementUrl) return [];
    let host = this.selectedService.procurementUrl;
    try {
      host = new URL(this.selectedService.procurementUrl).hostname;
    } catch {}
    return [
      {
        name: host,
        lot: 'Davlat xaridlari tizimidagi taklif',
        url: this.selectedService.procurementUrl,
      },
    ];
  }

  ngAfterViewInit(): void {
    this.viewInitialized = true;
    if (this.services.length) {
      this.setupAfterData();
    }
  }

  private setupAfterData(): void {
    const container = this.contentScroll?.nativeElement;
    if (!container) return;

    container.removeEventListener('scroll', this.scrollHandler);
    container.addEventListener('scroll', this.scrollHandler, { passive: true });

    this.route.fragment.subscribe((fragment) => {
      if (fragment) {
        this.tryScrollToFragment(fragment);
      } else {
        this.updateActiveSection();
      }
    });

    if (!this.routerSub) {
      this.routerSub = this.router.events
        .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
        .subscribe(() => {
          const fragment = this.route.snapshot.fragment;
          if (fragment) {
            this.tryScrollToFragment(fragment);
          }
        });
    }
  }

  ngOnDestroy(): void {
    this.contentScroll?.nativeElement.removeEventListener(
      'scroll',
      this.scrollHandler,
    );
    clearTimeout(this.programmaticScrollTimeout);
    this.routerSub?.unsubscribe();
  }

  scrollToSection(id: string, smooth = true): void {
    const container = this.contentScroll?.nativeElement;
    if (!container) return;

    const cardRef = this.sectionCards?.find(
      (ref) => ref.nativeElement.dataset['serviceId'] === id,
    );

    if (!cardRef) return;

    const target = cardRef.nativeElement;

    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    const top = targetRect.top - containerRect.top + container.scrollTop;

    // Scroll davomida active o'zgarmasin
    this.isProgrammaticScroll = true;

    // Darhol sidebar active qilamiz
    this.activeSectionId = id;

    container.scrollTo({
      top: Math.max(0, top),
      behavior: smooth ? 'smooth' : 'auto',
    });

    // URL fragment
    this.router.navigate([], {
      relativeTo: this.route,
      fragment: id,
      replaceUrl: true,
    });

    clearTimeout(this.programmaticScrollTimeout);

    this.programmaticScrollTimeout = setTimeout(
      () => {
        this.isProgrammaticScroll = false;
        this.updateActiveSection();
      },
      smooth ? 800 : 50,
    );
  }

  private tryScrollToFragment(id: string, attempt = 0): void {
    const cardRef = this.sectionCards?.find(
      (ref) => ref.nativeElement.dataset['serviceId'] === id,
    );

    if (cardRef) {
      this.scrollToSection(id);
      return;
    }

    if (attempt < 20) {
      setTimeout(() => this.tryScrollToFragment(id, attempt + 1), 50);
    }
  }

  private updateActiveSection(): void {
    if (this.isProgrammaticScroll) return;

    const container = this.contentScroll?.nativeElement;
    if (!container || !this.services.length) return;

    const containerRect = container.getBoundingClientRect();

    // Card active bo'lishi uchun uning yuqori qismi
    // container tepasidan o'tgan bo'lishi kerak.
    const triggerPoint = containerRect.top + 80;

    let activeId = this.services[0].id;

    for (const cardRef of this.sectionCards) {
      const card = cardRef.nativeElement;
      const rect = card.getBoundingClientRect();

      if (rect.top <= triggerPoint) {
        activeId = card.dataset['serviceId'] ?? activeId;
      } else {
        break;
      }
    }

    // Eng pastga kelganda oxirgi card active
    const isAtBottom =
      container.scrollTop + container.clientHeight >=
      container.scrollHeight - 5;

    if (isAtBottom) {
      activeId = this.services[this.services.length - 1].id;
    }

    if (activeId !== this.activeSectionId) {
      this.activeSectionId = activeId;
    }
  }

  // --- Modal ochish/yopish ---

  private trackEvent(
    eventType: 'detail' | 'call_click' | 'procurement_click',
    serviceId: string,
  ): void {
    this.api
      .trackEvent({
        event_type: eventType,
        service_id: Number(serviceId),
      })
      .subscribe({
        error: () => {},
      });
  }

  openOrderModal(service: ServiceCardVM): void {
    this.selectedService = service;

    this.callbackPhone = '';
    this.callbackPhoneTouched = false;

    this.orderModalOpen = true;

    // this.trackEvent('order_open', service.id);
  }

  openGovModal(service: ServiceCardVM): void {
    this.selectedService = service;
    this.govModalOpen = true;
    this.trackEvent('procurement_click', service.id);
  }

  callOperator(): void {
    if (!this.selectedService) return;
    this.trackEvent('call_click', this.selectedService.id);
    window.location.href = `tel:${this.selectedService.phone.replace(/\s|-/g, '')}`;
  }

  trackDetailClick(serviceId: string): void {
    this.trackEvent('detail', serviceId);
  }

  submitCallback(phone: string): void {
    if (!this.selectedService || !phone || this.submitting) {
      return;
    }

    const normalizedPhone = this.normalizePhone(phone);

    this.submitting = true;

    this.api
      .createLead({
        phone_number: normalizedPhone,
        service_id: Number(this.selectedService.id),
      })
      .subscribe({
        next: () => {
          this.submitting = false;
          this.orderModalOpen = false;

          this.messageService.add({
            severity: 'success',
            summary: this.translate.instant(
              'PRODUCT_SERVICES.LEAD.SUCCESS_SUMMARY',
            ),
            detail: this.translate.instant(
              'PRODUCT_SERVICES.LEAD.SUCCESS_DETAIL',
            ),
          });
        },

        error: () => {
          this.submitting = false;

          this.messageService.add({
            severity: 'error',
            summary: this.translate.instant(
              'PRODUCT_SERVICES.LEAD.ERROR_SUMMARY',
            ),
            detail: this.translate.instant(
              'PRODUCT_SERVICES.LEAD.ERROR_DETAIL',
            ),
          });
        },
      });
  }

  private normalizePhone(raw: string): string {
    let digits = raw.replace(/\D/g, '');
    if (!digits.startsWith('998')) {
      digits = '998' + digits;
    }
    return '+' + digits;
  }
}
