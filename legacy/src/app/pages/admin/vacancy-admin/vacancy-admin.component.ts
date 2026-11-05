import { Component } from '@angular/core';
import { VacancyDto, VacancyApi } from '../../../api/vacancy.api';
import { Button } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { Tag } from 'primeng/tag';
import { Dialog } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { NgIf, NgClass } from '@angular/common';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { Tooltip } from "primeng/tooltip";

@Component({
  selector: 'app-vacancy-admin',
  imports: [
    Button,
    TableModule,
    Tag,
    Dialog,
    FormsModule,
    NgIf,
    Toast,
    NgClass,
    Tooltip
],
  providers: [MessageService],
  templateUrl: './vacancy-admin.component.html',
  styleUrls: ['./vacancy-admin.component.css'],
})
export class VacancyAdminComponent {
  vacancies: VacancyDto[] = [];
  selectedVacancy: VacancyDto | null = null;

  displayDialog = false;
  isEdit = false;

  // Form object
  form: VacancyDto = {
    title: '',
    description: '',
    is_public: true,
    info: null,
  };

  // Textarea string for JSON
  infoText: string = '';
  infoUploadError: string = '';

  page = 1;
  limit = 100;

  constructor(
    private vacancyApi: VacancyApi,
    private messageService: MessageService,
  ) {}

  ngOnInit() {
    this.loadVacancies();
  }

  loadVacancies() {
    this.vacancyApi
      .privateList({ page: this.page, limit: this.limit })
      .subscribe((res: any) => {
        this.vacancies = Array.isArray(res?.data?.vacancies) ? res.data.vacancies : [];
      });
  }

  openCreate() {
    this.isEdit = false;
    this.form = { title: '', description: '', is_public: true, info: null };
    this.infoText = '';
    this.displayDialog = true;
  }

  openEdit(v: VacancyDto) {
    this.isEdit = true;
    this.selectedVacancy = v;
    this.form = { ...v };
    this.infoText = v.info ? JSON.stringify(v.info, null, 2) : '';
    this.displayDialog = true;
  }

  save() {
    // JSON validation
    try {
      this.form.info = this.infoText ? JSON.parse(this.infoText) : null;
      this.infoUploadError = '';
    } catch (e) {
      this.infoUploadError = 'JSON format xato';
      return;
    }

    // API: v1/admin/vacancy/create
    this.vacancyApi.create(this.form).subscribe({
      next: () => {
        this.displayDialog = false;
        this.loadVacancies();
        this.messageService.add({
          severity: 'success',
          summary: 'Muvaffaqiyat',
          detail: this.form.id ? 'Vakansiya yangilandi' : 'Vakansiya yaratildi',
          life: 3000,
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Xato',
          detail: this.form.id
            ? 'Yangilashda xatolik yuz berdi'
            : 'Yaratishda xatolik yuz berdi',
          life: 3000,
        });
      },
    });
  }

  toggleStatus(vacancy: VacancyDto) {
    const action = vacancy.is_public ? 'Faolsizlantirish' : 'Faollashtirish';
    if (!confirm(`${action}ni xohlaysizmi?`)) return;

    this.vacancyApi.hideVacancy(vacancy.id!, !vacancy.is_public).subscribe({
      next: () => {
        vacancy.is_public = !vacancy.is_public;
        this.messageService.add({
          severity: 'success',
          summary: 'Muvaffaqiyat',
          detail: `E'lon ${vacancy.is_public ? 'faol qilindi' : 'yashirildi'}`,
          life: 3000,
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Xato',
          detail: 'E\'lon statusini o‘zgartirishda xatolik yuz berdi',
          life: 3000,
        });
      },
    });
  }
}

// hide(id: number) {
//   if (!confirm('Faolsizlantirishni xohlaysizmi?')) return;

//   this.vacancyApi.hide(id).subscribe({
//     next: () => {
//       this.loadVacancies();
//       this.messageService.add({
//         severity: 'success',
//         summary: 'Muvaffaqiyat',
//         detail: 'Vakansiya yashirildi',
//         life: 3000,
//       });
//     },
//     error: () => {
//       this.messageService.add({
//         severity: 'error',
//         summary: 'Xato',
//         detail: 'Vakansiyani yashirishda xatolik yuz berdi',
//         life: 3000,
//       });
//     },
//   });
// }

// save() {
//   try {
//     this.form.info = this.infoText ? JSON.parse(this.infoText) : null;
//     this.infoUploadError = '';
//   } catch (e) {
//     this.infoUploadError = 'Invalid JSON format';
//     return;
//   }

//   if (this.isEdit && this.selectedVacancy?.id) {
//     this.vacancyApi.update(this.selectedVacancy.id, this.form).subscribe({
//       next: () => {
//         this.displayDialog = false;
//         this.loadVacancies();
//         this.messageService.add({
//           severity: 'success',
//           summary: 'Muvaffaqiyat',
//           detail: 'Vakansiya yangilandi',
//           life: 3000,
//         });
//       },
//       error: () => {
//         this.messageService.add({
//           severity: 'error',
//           summary: 'Xato',
//           detail: 'Yangilashda xatolik yuz berdi',
//           life: 3000,
//         });
//       },
//     });
//   } else {
//     this.vacancyApi.create(this.form).subscribe({
//       next: () => {
//         this.displayDialog = false;
//         this.loadVacancies();
//         this.messageService.add({
//           severity: 'success',
//           summary: 'Muvaffaqiyat',
//           detail: 'Vakansiya yaratildi',
//           life: 3000,
//         });
//       },
//       error: () => {
//         this.messageService.add({
//           severity: 'error',
//           summary: 'Xato',
//           detail: 'Yaratishda xatolik yuz berdi',
//           life: 3000,
//         });
//       },
//     });
//   }
// }
