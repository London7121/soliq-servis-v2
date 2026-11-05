import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule, TableLazyLoadEvent } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TooltipModule } from 'primeng/tooltip';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageService, ConfirmationService } from 'primeng/api';
import { Tab, TabList, Tabs, TabPanels, TabPanel } from 'primeng/tabs';
import { ProductAndServicesApi } from '../../../api/productAndServices/product-and-services.api';
import { ServiceItem } from '../../../models/product-and-services.model';
import { Divider } from 'primeng/divider';
import { ProductAndServicesFormComponent } from '../product-and-services-form/product-and-services-form.component';
import { Image } from 'primeng/image';

@Component({
  selector: 'app-product-and-services',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    TagModule,
    DialogModule,
    ToastModule,
    ConfirmDialogModule,
    TooltipModule,
    IconFieldModule,
    InputIconModule,
    SkeletonModule,
    Divider,
    Tab,
    TabList,
    Tabs,
    TabPanels,
    TabPanel,
    ProductAndServicesFormComponent,
    Image,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './product-and-services.component.html',
  styleUrl: './product-and-services.component.css',
})
export class ProductAndServicesComponent implements OnInit {
  private readonly api = inject(ProductAndServicesApi);
  private readonly messageService = inject(MessageService);
  private readonly confirmationService = inject(ConfirmationService);

  items: ServiceItem[] = [];
  totalRecords = 0;
  loading = false;

  page = 1;
  limit = 10;
  search = '';

  detailVisible = false;
  detailLoading = false;

  selectedItem: ServiceItem | null = null;

  formVisible = false;
  formEditItem: ServiceItem | null = null;

  private searchTimeout: any;

  ngOnInit(): void {
    this.loadItems();
  }

  openCreateForm(): void {
    this.formEditItem = null;
    this.formVisible = true;
  }

  openEditForm(item: ServiceItem): void {
    this.formEditItem = item;
    this.formVisible = true;
  } 

  onFormSaved(): void {
    this.loadItems();
  }

  loadItems(event?: TableLazyLoadEvent): void {
    this.loading = true;

    if (event) {
      this.page = (event.first ?? 0) / (event.rows ?? this.limit) + 1;
      this.limit = event.rows ?? this.limit;
    }

    this.api
      .listAdminPaged({
        page: this.page,
        limit: this.limit,
        search: this.search,
      })
      .subscribe({
        next: (res) => {
          this.items = res.data.services;
          this.totalRecords = res.data.count;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Xatolik',
            detail: "Ma'lumotlarni yuklashda xatolik yuz berdi",
          });
        },
      });
  }

  onSearchChange(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.page = 1;
      this.loadItems();
    }, 400);
  }

  viewDetail(item: ServiceItem): void {
    this.detailVisible = true;
    this.detailLoading = true;
    this.selectedItem = null;
    this.api.getByIdAdmin(item.id).subscribe({
      next: (res) => {
        this.selectedItem = res.data;
        this.detailLoading = false;
      },
      error: () => {
        this.detailLoading = false;
        this.detailVisible = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: "Ma'lumotni yuklashda xatolik yuz berdi",
        });
      },
    });
  }

  onDelete(item: ServiceItem): void {
    this.confirmationService.confirm({
      message: `"${item.name_uz}" xizmatini o'chirmoqchimisiz?`,
      header: 'Tasdiqlash',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Ha',
      rejectLabel: "Yo'q",
      accept: () => {
        this.api.deleteAdmin(item.id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Muvaffaqiyatli',
              detail: "O'chirildi",
            });
            this.loadItems();
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Xatolik',
              detail: "O'chirishda xatolik",
            });
          },
        });
      },
    });
  }

  onTogglePublic(item: ServiceItem): void {
    this.api.hideAdmin(item.id, !item.is_public).subscribe({
      next: () => {
        item.is_public = !item.is_public;
        this.messageService.add({
          severity: 'success',
          summary: 'Yangilandi',
          detail: `Holat: ${item.is_public ? 'Faol' : 'NoFaol'}`,
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: 'Holatni yangilashda xatolik',
        });
      },
    });
  }

  onRowReorder(event: any): void {
    const order = this.items.map((item) => Number(item.id));

    this.api.reorderServices(order).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Muvaffaqiyatli',
          detail: 'Tartib saqlandi',
        });
        this.loadItems()
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: 'Tartibni saqlashda xatolik yuz berdi',
        });

        this.loadItems({
          first: 0,
          rows: this.limit,
        } as any);
      },
    });
  }
}
