import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Dialog } from 'primeng/dialog';
import { ButtonDirective } from 'primeng/button';

import { ProductAndServicesApi } from '../../../api/productAndServices/product-and-services.api';
import {
  GovLink,
  ServiceDetailVM,
  ServiceItem,
} from '../../../models/product-and-services.model';
import { NgFor, NgIf } from '@angular/common';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { OrderServiceModalComponent } from '../../../components/order-service-modal/order-service-modal.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-services-detail',
  imports: [
    RouterLink,
    Dialog,
    FormsModule,
    NgFor,
    NgIf,
    Toast,
    ButtonDirective,
    OrderServiceModalComponent,
    TranslateModule,
  ],
  providers: [MessageService],
  templateUrl: './services-detail.component.html',
  styleUrl: './services-detail.component.css',
})
export class ServicesDetailComponent implements OnInit {
  private readonly api = inject(ProductAndServicesApi);
  private readonly route = inject(ActivatedRoute);
  private readonly messageService = inject(MessageService);

  service: ServiceDetailVM | null = null;
  loading = false;
  loadError = false;

  orderModalOpen = false;
  govModalOpen = false;
  callbackPhone = '';

  submitting = false;
  submitError = false;
  submitSuccess = false;

  callbackPhoneTouched = false;

  constructor(private translate: TranslateService) {}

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

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.loadError = true;
      return;
    }
    this.loadService(id);
  }

  loadService(id: number): void {
    this.loading = true;
    this.loadError = false;

    this.api.getByIdPublic(id).subscribe({
      next: (res) => {
        this.service = this.mapToDetail(res.data);
        this.loading = false;
        this.trackEvent('detail', this.service.id);
      },
      error: () => {
        this.loading = false;
        this.loadError = true;
      },
    });
  }

  private mapToDetail(item: ServiceItem): ServiceDetailVM {
    return {
      id: String(item.id),
      title: item.name_uz,
      isFree: item.kind === 'free',
      description: item.description_uz,
      audience: item.audience_uz,
      advantages: (item.advantages_uz || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      requirements: item.requirements_uz,
      price: item.price_uz,
      phone: item.contact_phone,
      ip_phone: item.ip_phone,
      email: item.contact_email,
      procurementUrl: item.procurement_url,
    };
  }

  get govLinks(): GovLink[] {
    if (!this.service?.procurementUrl) return [];
    let host = this.service.procurementUrl;
    try {
      host = new URL(this.service.procurementUrl).hostname;
    } catch {
      /* url notog'ri bo'lsa, xom holicha qoldiramiz */
    }
    return [
      {
        name: host,
        lot: 'Davlat xaridlari tizimidagi taklif',
        url: this.service.procurementUrl,
      },
    ];
  }

  openOrder(): void {
    this.callbackPhone = '';
    this.callbackPhoneTouched = false;
    this.orderModalOpen = true;
  }

  closeOrder(): void {
    this.orderModalOpen = false;
  }
  openGov(): void {
    this.govModalOpen = true;
    if (this.service) this.trackEvent('procurement_click', this.service.id); // ⬅️
  }

  callOperator(): void {
    if (!this.service) return;
    this.trackEvent('call_click', this.service.id); // ⬅️
    window.location.href = `tel:${this.service.phone.replace(/\s|-/g, '')}`;
  }

  closeGov(): void {
    this.govModalOpen = false;
  }

  // submitCallback(phone: string): void {
  //   if (!this.service || !phone || this.submitting) {
  //     return;
  //   }

  //   const normalizedPhone = this.normalizePhone(phone);

  //   this.submitting = true;

  //   this.api
  //     .createLead({
  //       phone_number: normalizedPhone,
  //       service_id: Number(this.service.id),
  //     })
  //     .subscribe({
  //       next: () => {
  //         this.submitting = false;
  //         this.orderModalOpen = false;

  //         this.messageService.add({
  //           severity: 'success',
  //           summary: 'Qabul qilindi',
  //           detail: "So'rovingiz qabul qilindi, tez orada bog'lanamiz.",
  //         });
  //       },

  //       error: () => {
  //         this.submitting = false;

  //         this.messageService.add({
  //           severity: 'error',
  //           summary: 'Xatolik',
  //           detail: "Yuborishda xatolik yuz berdi. Qaytadan urinib ko'ring.",
  //         });
  //       },
  //     });
  // }

  submitCallback(phone: string): void {
    if (!this.service || !phone || this.submitting) {
      return;
    }

    const normalizedPhone = this.normalizePhone(phone);

    this.submitting = true;

    this.api
      .createLead({
        phone_number: normalizedPhone,
        service_id: Number(this.service.id),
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
