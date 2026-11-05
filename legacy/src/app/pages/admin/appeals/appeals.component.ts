import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { VacancyApi } from '../../../api/vacancy.api';
import { MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { Tag } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import * as XLSX from 'xlsx';

interface Application {
  id: number;
  firstname: string;
  lastname: string;
  fathername: string;
  birth_date: string;
  phone_number: string;
  email: string;
  file_url: string;
  vacancy_id: number;
  created_at: string;
  vacancy_info: any;
}

@Component({
  selector: 'app-appeals',
  standalone: true,
  imports: [
    TableModule,
    ButtonModule,
    FormsModule,
    DatePipe,
    Tag,
    InputTextModule,
    Select,
    CommonModule,
  ],
  templateUrl: './appeals.component.html',
  styleUrls: ['./appeals.component.css'],
  providers: [MessageService],
})
export class AppealsComponent implements OnInit {
  excludedNames: string[] = ['London', 'test'];
  applications: Application[] = [];
  totalRecords = 0;
  loading = false;
  page = 1;
  limit = 10;
  first = 0;
  selectedVacancyId?: number;

  // Filter fields
  filterFio = '';
  filterPhone = '';
  filterPinfl = '';

  // Limit options
  limitOptions = [
    { label: '10 ta', value: 10 },
    { label: '25 ta', value: 25 },
    { label: '50 ta', value: 50 },
    { label: '100 ta', value: 100 },
  ];

  selectedApplication?: Application;
  displayDialog = false;
  detailLoading = false;

  constructor(
    private vacancyApi: VacancyApi,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.loading = true;

    this.vacancyApi
      .applicationsList({
        page: this.page,
        limit: this.limit,
        vacancy_id: this.selectedVacancyId,
        fio: this.filterFio || undefined,
        phone_number: this.filterPhone || undefined,
        pinfl: this.filterPinfl || undefined,
      })
      .subscribe({
        next: (res) => {
          this.loading = false;

          const data = res.data?.applications || [];

          // 🔥 FILTER HERE
          this.applications = data.filter(
            (app: any) => !this.excludedNames.includes(app.firstname),
          );

          this.totalRecords = res.data?.count || 0;
        },
        error: () => {
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Xatolik',
            detail: "Arizalarni yuklab bo'lmadi",
          });
        },
      });
  }

  applyFilters(): void {
    this.page = 1;
    this.first = 0;
    this.loadApplications();
  }

  clearFilters(): void {
    this.filterFio = '';
    this.filterPhone = '';
    this.filterPinfl = '';
    this.page = 1;
    this.first = 0;
    this.loadApplications();
  }

  onLimitChange(): void {
    this.page = 1;
    this.first = 0;
    this.loadApplications();
  }

  onPageChange(event: any): void {
    this.first = event.first;
    this.limit = event.rows;
    this.page = Math.floor(event.first / event.rows) + 1;
    this.loadApplications();
  }

  openResume(url: string) {
    const isPdf = url.toLowerCase().includes('.pdf');

    if (isPdf) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = url.split('/').pop() || 'file';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  openDetail(id: number) {
    this.detailLoading = true;
    this.displayDialog = true;

    this.vacancyApi.getApplicationById(id).subscribe({
      next: (res) => {
        this.detailLoading = false;
        this.selectedApplication = res.data;
      },
      error: () => {
        this.detailLoading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: "Ma'lumotni yuklab bo'lmadi",
        });
      },
    });
  }

  excelDownload(): void {
    // Resume ustunisiz, faqat kerakli ustunlar
    const exportData = this.applications.map((app, index) => ({
      'T/R': index + 1,
      Ism: app.firstname,
      Familiya: app.lastname,
      PINFL: (app as any).pinfl || '',
      'Otasining ismi': app.fathername,
      "Tug'ilgan sana": app.birth_date,
      Lavozim: app.vacancy_info?.subtitle?.uz || '',
      Telefon: app.phone_number,
      Email: app.email,
      'Yaratilgan sana': app.created_at
        ? new Date(app.created_at).toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })
        : '',
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);

    // Ustun kengliklarini sozlash
    ws['!cols'] = [
      { wch: 5 }, // T/R
      { wch: 15 }, // Ism
      { wch: 15 }, // Familiya
      { wch: 16 }, // PINFL
      { wch: 18 }, // Otasining ismi
      { wch: 14 }, // Tug'ilgan sana
      { wch: 25 }, // Lavozim
      { wch: 16 }, // Telefon
      { wch: 25 }, // Email
      { wch: 18 }, // Yaratilgan sana
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Murojaatlar');

    const today = new Date().toLocaleDateString('uz-UZ').replace(/\//g, '-');
    XLSX.writeFile(wb, `Murojaatlar_${today}.xlsx`);
  }
}
