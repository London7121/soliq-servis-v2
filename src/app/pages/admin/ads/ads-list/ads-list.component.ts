import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AdsApi } from '../../../../api/ads.api';
import { AdsItemDto } from '../../../../api/types';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PaginatorModule } from 'primeng/paginator';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-ads-list',
  standalone: true,
  imports: [CommonModule,
    TranslateModule,
    CommonModule,
    TranslateModule,
    CardModule,
    TableModule,
    ButtonModule,
    PaginatorModule,
    TagModule],
  templateUrl: './ads-list.component.html',
  styleUrl: './ads-list.component.css'
})
export class AdsListComponent {
  private adsApi = inject(AdsApi);
  private router = inject(Router);
  private translate = inject(TranslateService);

  items: Array<{ id: number; name: string; createdAt?: string }> = [];
  page = 1;
  limit = 10;
  total = 0;
  // Expose Math to template
  Math = Math;

  constructor() {
    this.loadAds();
  }

  add() {
    this.router.navigate(['/admin', 'ads', 'new']);
  }

  edit(id: number | string) {
    this.router.navigate(['/admin', 'ads', 'edit', id]);
  }

  remove(id: number) {
    const msg = this.translate.instant('COMMON.CONFIRM_DELETE');
    if (!confirm(msg)) return;
    // Delete via admin endpoint: DELETE /api/v1/admin/ads/{id}
    this.adsApi.deleteAdmin(id).subscribe({ next: () => this.loadAds() });
  }

  loadAds(): void {
    this.adsApi.listAdminPaged({ page: this.page, limit: this.limit }).subscribe({
      next: (res: any) => {
        const payload = (res?.data ?? res) as any;
        const items = (payload?.advertisements ?? payload?.Rows ?? payload?.ads ?? payload?.content ?? []) as any[];
        this.total = (payload?.totalRows ?? payload?.count ?? payload?.total ?? payload?.totalElements ?? items.length) as number;
        this.items = items.map((it: any) => ({ id: it.id, name: it.url ?? it.name ?? '-', createdAt: it.created_at ?? it.createdAt }));
      },
      error: () => { this.items = []; this.total = 0; }
    });
  }

  nextPage(): void { if (this.page * this.limit < this.total) { this.page += 1; this.loadAds(); } }
  prevPage(): void { this.page = Math.max(1, this.page - 1); this.loadAds(); }

  onPageChange(event: any): void {
    this.page = event.page + 1;
    this.limit = event.rows;
    this.loadAds();
  }
}


