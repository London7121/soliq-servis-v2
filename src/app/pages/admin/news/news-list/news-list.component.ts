import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NewsApi } from '../../../../api/news.api';
import { NewsItemDto, NewsListResponse, Page } from '../../../../api/types';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { PaginatorModule } from 'primeng/paginator';
import { CardModule } from 'primeng/card';
@Component({
  selector: 'app-admin-news-list',
  standalone: true,
  imports: [RouterLink, TranslateModule, DatePipe, TableModule,
    ButtonModule,
    TagModule,
    PaginatorModule,CardModule],
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.css'
})
export class NewsListComponent implements OnInit {
  private readonly api = inject(NewsApi);
  private readonly translate = inject(TranslateService);

  newsItems: Array<{ id: number; title: string; date: string | Date; isPublic: boolean }> = [];
  page = 1;
  limit = 10;
  total = 0;
  // Expose Math to template
  Math = Math;

  ngOnInit(): void {
    this.loadNews();
  }

  loadNews(): void {
    this.api.listPaged({ page: this.page, limit: this.limit }).subscribe({
      next: (res: NewsListResponse) => {
        // console.log(res);

        // Support payload in root or nested in data, and different key casing
        const payload = (res?.data || res) as any;
        const items = (payload?.News ?? payload?.news ?? []) as NewsItemDto[];
        this.total = (payload?.Count ?? payload?.count ?? items.length) as number;
        this.newsItems = items.map((it: NewsItemDto) => ({
          id: it.id,
          title: it.title_uz || it.title_ru || it.title_en || '—',
          date: (it.created_at || it.createdAt) as any,
          isPublic: Boolean((it as any).is_public ?? it.is_public)
        }));

      },
      error: () => { this.newsItems = []; this.total = 0; }
    });
  }

  nextPage(): void {
    if (this.page * this.limit < this.total) { this.page += 1; this.loadNews(); }
  }
  prevPage(): void { this.page = Math.max(1, this.page - 1); this.loadNews(); }

  onDelete(id: number): void {
    const message = this.translate.instant('COMMON.CONFIRM_DELETE') || 'Удалить запись?';
    if (!window.confirm(message)) return;
    this.api.deleteAdmin(id).subscribe({
      next: () => {
        // Если удалили последнюю запись на странице – отступим на страницу назад
        const remainingOnPage = (this.total - 1) - ((this.page - 1) * this.limit);
        if (remainingOnPage <= 0 && this.page > 1) this.page -= 1;
        this.loadNews();
      },
      error: () => {
        // Фоллбек на публичный DELETE, если админ-эндпоинт недоступен
        this.api.delete(id).subscribe({ next: () => this.loadNews() });
      }
    });
  }
  onPageChange(event: any) {
  this.page = event.page + 1;
  this.limit = event.rows;
  this.loadNews();
}

}


