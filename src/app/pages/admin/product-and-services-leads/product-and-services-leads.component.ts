import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule, TableLazyLoadEvent } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';

import { ProductAndServicesApi } from '../../../api/productAndServices/product-and-services.api';
import {
  LeadItem,
  LeadStatus,
} from '../../../models/product-and-services.model';
import { Divider } from 'primeng/divider';

interface StatusOption {
  label: string;
  value: LeadStatus | null;
}

@Component({
  selector: 'app-product-and-services-leads',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    TagModule,
    SkeletonModule,
    ToastModule,
    TooltipModule,
    DialogModule,
    Divider,
  ],
  providers: [MessageService],
  templateUrl: './product-and-services-leads.component.html',
  styleUrl: './product-and-services-leads.component.css',
})
export class ProductAndServicesLeadsComponent implements OnInit {
  private readonly api = inject(ProductAndServicesApi);
  private readonly messageService = inject(MessageService);

  leads: LeadItem[] = [];
  totalRecords = 0;
  loading = false;

  page = 1;
  limit = 10;

  serviceIdFilter: number | null = null;
  statusFilter: LeadStatus | null = null;

  statusUpdating = false;
  editStatus: LeadStatus | null = null;
  editNote = '';

  statusOptions: StatusOption[] = [
    { label: 'Barchasi', value: null },
    { label: 'Yangi', value: 'new' },
    { label: 'Jarayonda', value: 'in_progress' },
    { label: 'Bajarilgan', value: 'done' },
    { label: 'Rad etilgan', value: 'rejected' },
  ];

  detailVisible = false;
  selectedLead: LeadItem | null = null;
  detailLoading = false;

  ngOnInit(): void {
    this.loadLeads();
  }

  loadLeads(event?: TableLazyLoadEvent): void {
    this.loading = true;

    if (event) {
      this.page = (event.first ?? 0) / (event.rows ?? this.limit) + 1;
      this.limit = event.rows ?? this.limit;
    }

    this.api
      .getLeadsAdmin({
        page: this.page,
        limit: this.limit,
        service_id: this.serviceIdFilter ?? undefined,
        status: this.statusFilter ?? undefined,
      })
      .subscribe({
        next: (res) => {
          this.leads = res.data.leads;
          this.totalRecords = res.data.count;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Xatolik',
            detail: 'Murojaatlarni yuklashda xatolik yuz berdi',
          });
        },
      });
  }

  viewDetail(lead: LeadItem): void {
    this.detailVisible = true;
    this.detailLoading = true;
    this.selectedLead = null;

    this.api.getLeadByIdAdmin(lead.id).subscribe({
      next: (res) => {
        this.selectedLead = res.data;
        this.detailLoading = false;
      },
      error: () => {
        this.detailLoading = false;
        this.detailVisible = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: 'Murojaatni yuklashda xatolik yuz berdi',
        });
      },
    });
  }

  saveStatus(): void {
    if (!this.selectedLead || !this.editStatus) return;

    this.statusUpdating = true;
    this.api
      .updateLeadStatus(this.selectedLead.id, {
        status: this.editStatus,
        note: this.editNote,
      })
      .subscribe({
        next: (res) => {
          this.selectedLead = res.data;
          this.statusUpdating = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Yangilandi',
            detail: 'Status muvaffaqiyatli yangilandi',
          });
          // ro'yxatdagi mos qatorni ham yangilaymiz
          const idx = this.leads.findIndex((l) => l.id === res.data.id);
          if (idx > -1) this.leads[idx] = res.data;
        },
        error: () => {
          this.statusUpdating = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Xatolik',
            detail: 'Statusni yangilashda xatolik yuz berdi',
          });
        },
      });
  }

  onFilterChange(): void {
    this.page = 1;
    this.loadLeads();
  }

  clearFilters(): void {
    this.serviceIdFilter = null;
    this.statusFilter = null;
    this.page = 1;
    this.loadLeads();
  }

  statusLabel(status: LeadStatus): string {
    return this.statusOptions.find((o) => o.value === status)?.label ?? status;
  }

  statusSeverity(status: LeadStatus): 'info' | 'warn' | 'success' | 'danger' {
    switch (status) {
      case 'new':
        return 'info';
      case 'in_progress':
        return 'warn';
      case 'done':
        return 'success';
      case 'rejected':
        return 'danger';
      default:
        return 'info';
    }
  }
}
