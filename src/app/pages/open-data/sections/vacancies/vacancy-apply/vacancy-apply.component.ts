import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ConfirmationService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';

import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { ProgressBar } from 'primeng/progressbar';
import { Button } from 'primeng/button';

import { VacancyApi } from '../../../../../api/vacancy.api';
import { FileApi } from '../../../../../api/file.api';

type Lang = 'uz' | 'ru' | 'en';

type I18nText = {
  uz: string;
  ru: string;
  en: string;
};

type NavState = {
  vacancyId?: number;
  title?: I18nText;
  subtitle?: I18nText;
};

@Component({
  selector: 'app-vacancy-apply',
  standalone: true,
  imports: [
    TranslateModule,
    Toast,
    ReactiveFormsModule,
    ProgressBar,
    Button,
    NgIf,
    ConfirmDialog,
  ],
  templateUrl: './vacancy-apply.component.html',
  styleUrls: ['./vacancy-apply.component.css'],
  providers: [MessageService, ConfirmationService],
})
export class VacancyApplyComponent implements OnInit {
  vacancyId!: number;

  vacancyTitle: I18nText = {
    uz: 'Lavozim',
    ru: 'Должность',
    en: 'Position',
  };

  form: FormGroup;
  fileName = '';
  fileUrl = '';
  uploading = false;
  uploadProgress = 0;

  constructor(
    private fb: FormBuilder,
    private fileApi: FileApi,
    private vacancyApi: VacancyApi,
    private messageService: MessageService,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private router: Router,
    private confirmationService: ConfirmationService,
  ) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      middleName: [''],
      birthDate: ['', Validators.required],
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{2} [0-9]{3}-[0-9]{2}-[0-9]{2}$'),
        ],
      ],
      pinfl: ['', [Validators.required, Validators.pattern('^[0-9]{14}$')]],
    });
  }

  onPinflInput(event: any) {
    let value = event.target.value;

    value = value.replace(/\D/g, '');

    if (value.length > 14) {
      value = value.slice(0, 14);
    }

    this.form.get('pinfl')?.setValue(value, { emitEvent: false });
  }
  onPhoneInput(event: any) {
    let value = event.target.value;

    value = value.replace(/\D/g, '').slice(0, 9);

    let formatted = '';

    if (value.length > 0) {
      formatted += value.substring(0, 2);
    }
    if (value.length >= 3) {
      formatted += ' ' + value.substring(2, 5);
    }
    if (value.length >= 6) {
      formatted += '-' + value.substring(5, 7);
    }
    if (value.length >= 8) {
      formatted += '-' + value.substring(7, 9);
    }

    this.form.get('phone')?.setValue(formatted, { emitEvent: false });
  }

  ngOnInit(): void {
    this.vacancyId = Number(this.route.snapshot.paramMap.get('id'));

    const navState = history.state;

    if (navState?.subtitle) {
      this.vacancyTitle = navState.subtitle;
    } else {
      const savedTitle = sessionStorage.getItem('selectedVacancyTitle');
      if (savedTitle) {
        this.vacancyTitle = JSON.parse(savedTitle);
      }
    }
  }

  get lang(): Lang {
    const current = this.translate.currentLang;

    if (current === 'uz' || current === 'ru' || current === 'en') {
      return current;
    }

    return 'uz';
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    this.fileName = file.name;
    this.uploading = true;
    this.uploadProgress = 0;

    try {
      this.fileApi.uploadResume(file).subscribe({
        next: (res) => {
          this.uploading = false;
          this.uploadProgress = 100;

          const baseUrl = 'https://cdn.soliqservis.uz/service/';

          this.fileUrl = res?.data?.url ? res.data.url : '';

          this.messageService.add({
            severity: 'success',
            summary: 'Muvaffaqiyatli',
            detail: this.fileName,
          });
        },
        error: () => {
          this.uploading = false;
          this.uploadProgress = 0;

          this.messageService.add({
            severity: 'error',
            summary: 'Xatolik',
            detail: 'Fayl yuklanmadi',
          });
        },
      });
    } catch (err: any) {
      this.uploading = false;
      this.uploadProgress = 0;

      this.messageService.add({
        severity: 'warn',
        summary: 'Ogohlantirish',
        detail: err.message,
      });
    }
  }

  openSample(): void {
    const url = 'assets/pdf/Malumotnoma(27).docx';

    const a = document.createElement('a');
    a.href = url;
    a.download = 'malumotnoma-namunasi.docx';
    a.click();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!this.fileUrl) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Ogohlantirish',
        detail: 'Iltimos, rezyumeni yuklang',
      });
      return;
    }

    this.confirmationService.confirm({
      message: "Shaxsiy ma'lumotlarimni qayta ishlashga roziman",
      header: 'Tasdiqlash',
      icon: 'pi pi-question-circle',
      acceptLabel: 'Roziman',
      rejectLabel: 'Bekor qilish',
      acceptButtonStyleClass: 'p-button-success',
      rejectButtonStyleClass: 'p-button-outlined',
      accept: () => this.sendApplication(),
    });
  }

  private sendApplication(): void {
    const dto = {
      firstname: this.form.value.firstName,
      lastname: this.form.value.lastName,
      fathername: this.form.value.middleName,
      birth_date: this.form.value.birthDate,
      phone_number: this.form.value.phone,
      pinfl: this.form.value.pinfl,
      file_url: this.fileUrl,
      vacancy_id: this.vacancyId,
      info: {
        vacancy_title: this.vacancyTitle[this.lang],
        pinfl: this.form.value.pinfl,
      },
    };

    this.vacancyApi.apply(dto).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Muvaffaqiyatli',
          detail: 'Ariza yuborildi',
        });
        this.form.reset();
        this.fileName = '';
        this.fileUrl = '';
        this.uploadProgress = 0;
        setTimeout(() => this.router.navigate(['/announcements']), 2000);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: 'Ariza yuborilmadi',
        });
      },
    });
  }
}

// submit(): void {
//   if (this.form.invalid) {
//     this.form.markAllAsTouched();
//     return;
//   }

//   if (!this.fileUrl) {
//     this.messageService.add({
//       severity: 'warn',
//       summary: 'Ogohlantirish',
//       detail: 'Iltimos, rezyumeni yuklang',
//     });
//     return;
//   }

//   const dto = {
//     firstname: this.form.value.firstName,
//     lastname: this.form.value.lastName,
//     fathername: this.form.value.middleName,
//     birth_date: this.form.value.birthDate,
//     phone_number: this.form.value.phone,
//     pinfl: this.form.value.pinfl,
//     file_url: this.fileUrl,
//     vacancy_id: this.vacancyId,
//     info: {
//       vacancy_title: this.vacancyTitle[this.lang],
//       pinfl: this.form.value.pinfl,
//     },
//   };

//   this.vacancyApi.apply(dto).subscribe({
//     next: () => {
//       this.messageService.add({
//         severity: 'success',
//         summary: 'Muvaffaqiyatli',
//         detail: 'Ariza yuborildi',
//       });

//       this.form.reset();
//       this.fileName = '';
//       this.fileUrl = '';
//       this.uploadProgress = 0;
//       setTimeout(() => {
//         this.router.navigate(['/announcements']);
//       }, 2000);
//     },
//     error: () => {
//       this.messageService.add({
//         severity: 'error',
//         summary: 'Xatolik',
//         detail: 'Ariza yuborilmadi',
//       });
//     },
//   });
// }
