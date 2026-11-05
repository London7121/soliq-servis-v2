import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NewsApi } from '../../../../api/news.api';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FileUploadModule, FileSelectEvent } from 'primeng/fileupload';

@Component({
  selector: 'app-news-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink, TranslateModule, CardModule,
    InputTextModule,
    InputTextModule,
    ButtonModule,
    FileUploadModule],
  templateUrl: './news-edit.component.html',
  styleUrl: './news-edit.component.css'
})
export class NewsEditComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private newsApi = inject(NewsApi);
  private translate = inject(TranslateService);

  isEditMode = false;
  newsId: string | null = null;
  selectedFileName?: string;
  previewUrl?: string;

  form = this.fb.group({
    id: [null as number | null],
    title_ru: ['', [Validators.required, Validators.minLength(3)]],
    title_uz: ['', [Validators.required, Validators.minLength(3)]],
    title_en: ['', [Validators.required, Validators.minLength(3)]],
    body_ru: ['', [Validators.required, Validators.minLength(10)]],
    body_uz: ['', [Validators.required, Validators.minLength(10)]],
    body_en: ['', [Validators.required, Validators.minLength(10)]],
    is_public: [true],
    file: [null as File | null]
  });

  // Геттеры для удобного доступа к полям формы
  get title_ru() { return this.form.get('title_ru'); }
  get title_uz() { return this.form.get('title_uz'); }
  get title_en() { return this.form.get('title_en'); }
  get body_ru() { return this.form.get('body_ru'); }
  get body_uz() { return this.form.get('body_uz'); }
  get body_en() { return this.form.get('body_en'); }

  ngOnInit() {
    this.newsId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = this.newsId !== null;

    if (this.isEditMode) {
      this.loadNewsData();
    }
  }

  private loadNewsData() {
    const idNum = Number(this.newsId);
    if (!idNum || Number.isNaN(idNum)) return;
    // Fetch via admin GET /api/v1/admin/news/{id}
    this.newsApi.getAdminById(idNum).subscribe({
      next: (res) => {
        const payload = (res?.data || res) as any;
        this.form.patchValue({
          id: idNum,
          title_ru: payload?.title_ru || '',
          title_uz: payload?.title_uz || '',
          title_en: payload?.title_en || '',
          body_ru: payload?.body_ru || '',
          body_uz: payload?.body_uz || '',
          body_en: payload?.body_en || ''
        });
      }
    });
  }

  // Методы для проверки ошибок валидации
  getTitleError(field: 'title_ru' | 'title_uz' | 'title_en'): string {
    const ctrl = this.form.get(field);
    if (ctrl?.errors && ctrl.touched) {
      if (ctrl.errors['required']) return this.translate.instant('NEWS.EDIT.TITLE_REQUIRED');
      if (ctrl.errors['minlength']) return this.translate.instant('NEWS.EDIT.TITLE_MIN');
    }
    return '';
  }

  getBodyError(field: 'body_ru' | 'body_uz' | 'body_en'): string {
    const ctrl = this.form.get(field);
    if (ctrl?.errors && ctrl.touched) {
      if (ctrl.errors['required']) return this.translate.instant('NEWS.EDIT.BODY_REQUIRED');
      if (ctrl.errors['minlength']) return this.translate.instant('NEWS.EDIT.BODY_MIN');
    }
    return '';
  }

  // legacy getters removed

  // Проверка валидности поля
  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  // Проверка валидности поля с ошибками
  isFieldValid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.valid && field.touched);
  }

  // Получение общей ошибки формы
  getFormError(): string {
    if (this.form.errors?.['invalidData']) {
      return this.translate.instant('COMMON.CHECK_DATA');
    }
    return '';
  }

  // Подсчет символов для полей
  getCharacterCount(fieldName: string): number {
    const field = this.form.get(fieldName);
    return field?.value?.length || 0;
  }

  // Максимальное количество символов для полей
  getMaxCharacters(fieldName: string): number {
    const limits = {
      title: 200,
      description: 1000,
      content: 5000,
      tags: 100
    };
    return limits[fieldName as keyof typeof limits] || 0;
  }

  // Проверка превышения лимита символов
  isOverLimit(fieldName: string): boolean {
    return this.getCharacterCount(fieldName) > this.getMaxCharacters(fieldName);
  }

  // Получение процента заполнения
  getFillPercentage(fieldName: string): number {
    const current = this.getCharacterCount(fieldName);
    const max = this.getMaxCharacters(fieldName);
    return max > 0 ? Math.min((current / max) * 100, 100) : 0;
  }

  // Сохранение формы
  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.value as any;
    const fd = new FormData();
    if (this.isEditMode && this.newsId) {
      fd.append('id', String(this.newsId));
    }
    // Required text fields
    fd.append('title_ru', v.title_ru || '');
    fd.append('title_uz', v.title_uz || '');
    fd.append('title_en', v.title_en || '');
    fd.append('body_ru', v.body_ru || '');
    fd.append('body_uz', v.body_uz || '');
    fd.append('body_en', v.body_en || '');
    // Optional flags and files
    fd.append('is_public', String(v.is_public ?? true));
    const file: File | null = v.file;
    if (file) {
      // Use same image for all locales if only one file provided
      fd.append('image_ru', file, file.name);
      fd.append('image_uz', file, file.name);
      fd.append('image_en', file, file.name);
    }

    this.newsApi.createMultipart(fd).subscribe({
      next: () => this.router.navigate(['/admin/news-list']),
      error: () => this.router.navigate(['/admin/news-list'])
    });
  }

  // Отмена редактирования
  cancel() {
    this.router.navigate(['/admin/news-list']);
  }

  // Предварительный просмотр
  preview() {
    if (this.form.valid) {
      // В реальном приложении здесь был бы предварительный просмотр
      console.log('Preview news:', this.form.value);
    }
  }

  // onFileChange(event: Event) {
  //   const input = event.target as HTMLInputElement;
  //   const file = input.files && input.files[0];
  //   if (!file) return;
  //   this.form.patchValue({ file });
  //   this.selectedFileName = file.name;
  //   const reader = new FileReader();
  //   reader.onload = () => { this.previewUrl = reader.result as string; };
  //   reader.readAsDataURL(file);
  // }
  onFileChange(event: FileSelectEvent): void {
    const file = event.files?.[0];
    if (!file) return;

    this.form.patchValue({ file });
    this.selectedFileName = file.name;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

}
