import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule, TableLazyLoadEvent } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ProductAndServicesApi } from '../../../api/productAndServices/product-and-services.api';
import { ServiceStatItem } from '../../../models/product-and-services.model';

@Component({
  selector: 'app-product-and-services-stats',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DatePickerModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    TagModule,
    SkeletonModule,
    ToastModule,
  ],
  providers: [MessageService],
  templateUrl: './product-and-services-stats.component.html',
  styleUrl: './product-and-services-stats.component.css',
})
export class ProductAndServicesStatsComponent implements OnInit {
  private readonly api = inject(ProductAndServicesApi);
  private readonly messageService = inject(MessageService);

  stats: ServiceStatItem[] = [];
  totalRecords = 0;
  loading = false;

  page = 1;
  limit = 10;

  fromDate: Date | null = null;
  toDate: Date | null = null;
  serviceIdFilter: number | null = null;

  ngOnInit(): void {
    this.loadStats();
  }

  private toApiDate(date: Date | null): string | undefined {
    if (!date) return undefined;
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  loadStats(event?: TableLazyLoadEvent): void {
    this.loading = true;

    if (event) {
      this.page = (event.first ?? 0) / (event.rows ?? this.limit) + 1;
      this.limit = event.rows ?? this.limit;
    }

    this.api
      .getStatsAdmin({
        page: this.page,
        limit: this.limit,
        from: this.toApiDate(this.fromDate),
        to: this.toApiDate(this.toDate),
        service_id: this.serviceIdFilter ?? undefined,
      })
      .subscribe({
        next: (res) => {
          this.stats = res.data.stats;
          this.totalRecords = res.data.count;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Xatolik',
            detail: 'Statistikani yuklashda xatolik yuz berdi',
          });
        },
      });
  }

  onFilterChange(): void {
    this.page = 1;
    this.loadStats();
  }

  clearFilters(): void {
    this.fromDate = null;
    this.toDate = null;
    this.serviceIdFilter = null;
    this.page = 1;
    this.loadStats();
  }

  totalEngagement(item: ServiceStatItem): number {
    return (
      item.detail +
      // item.order_open +
      item.call_click +
      item.procurement_click +
      item.leads
    );
  }
}
