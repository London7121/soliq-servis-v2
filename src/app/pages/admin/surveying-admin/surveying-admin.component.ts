import { SurveyingService } from './../../../services/surveying.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { CardModule } from 'primeng/card';
import { SurveyingApi } from '../../../api/surveying.api';

interface SurveyingRecord {
  id: number;
  company_tin: string;
  company_name: string;
  region: string;
  district: string;
  service_type: number[];
  mine: string;
  product: string;
  phone_number: string;
  created_at: string;
}

interface SurveyingResponse {
  status: string;
  description: string;
  data: {
    requests: SurveyingRecord[];
    count: number;
    limit: number;
    offset: number;
  };
  request_id: string;
}

@Component({
  selector: 'app-surveying-admin',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    PaginatorModule,
    TagModule,
    SkeletonModule,
    CardModule,
  ],
  providers: [SurveyingApi],
  templateUrl: './surveying-admin.component.html',
  styleUrl: './surveying-admin.component.css',
})
export class SurveyingAdminComponent implements OnInit {
  records: SurveyingRecord[] = [];

  isLoading = false;

  // API pagination
  page = 1;
  limit = 10;

  // API'dagi count
  totalRecords = 0;

  skeletonRows = Array(this.limit).fill({});
  skeletonCols = Array(9).fill(null);

  constructor(
    private surveyingApi: SurveyingApi,
    private surveyingService: SurveyingService,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;

    this.surveyingApi
      .surveyingList({
        page: this.page,
        limit: this.limit,
      })
      .subscribe({
        next: (res: SurveyingResponse) => {
          this.records = res?.data?.requests ?? [];

          // API:
          // "count": 5
          this.totalRecords = res?.data?.count ?? 0;

          // Agar API boshqa limit qaytarsa
          this.limit = res?.data?.limit ?? this.limit;

          this.skeletonRows = Array(this.limit).fill({});

          this.isLoading = false;
        },

        error: (err) => {
          console.error('Surveying list error:', err);

          this.records = [];
          this.totalRecords = 0;
          this.isLoading = false;
        },
      });
  }

  onPageChange(event: any): void {
    // PrimeNG page 0 dan boshlaydi
    this.page = event.page + 1;

    this.limit = event.rows;

    this.loadData();
  }

  getServiceNames(ids: number[]): string {
    if (!ids?.length) {
      return '-';
    }

    return ids
      .map((id) => this.surveyingService.getById(id)?.title ?? `#${id}`)
      .join(', ');
  }

  formatDate(date: string): string {
    if (!date) {
      return '-';
    }

    return new Date(date).toLocaleString('uz-UZ', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
