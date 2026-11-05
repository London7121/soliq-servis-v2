import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SafeUrlPipe } from '../../../pipes/safe-url.pipe';

interface ProgramVideo {
  id: number;
  src: string;
}

@Component({
  selector: 'app-taxpay',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule, SafeUrlPipe],
  templateUrl: './taxpay.component.html',
  styleUrl: './taxpay.component.css'
})
export class TaxpayComponent {
  private fb = inject(FormBuilder);
  private translate = inject(TranslateService);

  quyoshliVideo?: ProgramVideo;
  ijtimoiyVideo?: ProgramVideo;
  programVideos: Record<number, string> = {};

  submitted = false;

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    companyName: ['', [Validators.required, Validators.minLength(2)]],
    address: ['', [Validators.required, Validators.minLength(5)]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?\d[\d\s()\-]{8,}$/)]],
    email: ['', [Validators.required, Validators.email]],
    purpose: ['', [Validators.required, Validators.minLength(10)]]
  });

  isInvalid(name: string): boolean {
    const c = this.form.get(name);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }

  error(name: string): string {
    const c = this.form.get(name);
    if (!c || !c.errors) return '';
    if (c.errors['required']) return this.translate.instant('TAXPAY.FORM.VALIDATION.REQUIRED');
    if (c.errors['minlength']) return this.translate.instant('TAXPAY.FORM.VALIDATION.MINLENGTH', { count: c.errors['minlength'].requiredLength });
    if (c.errors['email']) return this.translate.instant('TAXPAY.FORM.VALIDATION.EMAIL');
    if (c.errors['pattern'] && name === 'phone') return this.translate.instant('TAXPAY.FORM.VALIDATION.PHONE');
    return this.translate.instant('TAXPAY.FORM.VALIDATION.CHECK');
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submitted = true;
    this.form.reset();
  }

  fillSample(): void {
    this.form.patchValue({
      fullName: this.translate.instant('TAXPAY.FORM.SAMPLE.FULL_NAME'),
      companyName: this.translate.instant('TAXPAY.FORM.SAMPLE.COMPANY_NAME'),
      address: this.translate.instant('TAXPAY.FORM.SAMPLE.ADDRESS'),
      phone: this.translate.instant('TAXPAY.FORM.SAMPLE.PHONE'),
      email: this.translate.instant('TAXPAY.FORM.SAMPLE.EMAIL'),
      purpose: this.translate.instant('TAXPAY.FORM.SAMPLE.PURPOSE')
    });
    this.submitted = false;
  }

  programs = [
    {
      title: 'TAXPAY.PROGRAMS.SOLAR.TITLE',
      desc: 'TAXPAY.PROGRAMS.SOLAR.DESC',
      videoId: 'https://cdn.soliqservis.uz/service/videos/5e3aeb7d-4177-4b71-892d-614d91b0c88b.mp4',
      docs: [
        {
          label: 'TAXPAY.PROGRAMS.SOLAR.DOC1',
          url: 'https://lex.uz/docs/-6385716'
        },
        {
          label: 'TAXPAY.PROGRAMS.SOLAR.DOC2',
          url: 'https://play.google.com/store/apps/details?id=uz.soliq.mobile'
        },
        {
          label: 'TAXPAY.PROGRAMS.SOLAR.DOC3',
          url: 'https://uza.uz/oz/posts/2023-yilda-qayta-tiklanuvchi-energiya-manbalarini-va-energiya-tejovchi-texnologiyalarni-joriy-etishni-jadallashtirish-chora-tadbirlari-togrisida_455004'
        }
      ]
    },
    {
      title: 'TAXPAY.PROGRAMS.CASHBACK.TITLE',
      desc: 'TAXPAY.PROGRAMS.CASHBACK.DESC',
      videoId: 'https://cdn.soliqservis.uz/service/videos/95af8eee-845a-45bf-8c6a-4cd06e957dbb.mp4',
      docs: [
        { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC1', url: '#' },
        { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC2', url: 'https://lex.uz/docs/-5688101#-5691607' },
        { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC3', url: 'https://t.me/soliqnews/12277' },
        { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC4', url: '#' },
        { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC5', url: '#' },
        { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC6', url: '#' },
        { label: 'TAXPAY.PROGRAMS.CASHBACK.DOC7', url: '#' },
        { label: 'TAXPAY.PROGRAMS.CASHBACK.MORE', url: 'https://lex.uz/ru/docs/6424449' }
      ]
    }
  ];


  solarTitle = 'TAXPAY.SOLAR.TITLE';

  solarFacts = [
    {
      icon: 'assets/icons/feature/sun-sunny-svgrepo-com.svg',
      text: 'TAXPAY.SOLAR.FACT1'
    },
    {
      icon: 'assets/icons/feature/sun-sunny-svgrepo-com.svg',
      text: 'TAXPAY.SOLAR.FACT2'
    },
    {
      icon: '',
      text: 'TAXPAY.SOLAR.FACT3'
    }
  ];

  solarMoreLink = 'https://lex.uz/docs/-6385716';

  videoUrl =
    'https://cdn.soliqservis.uz/service/uploads/8464ced2-b75f-473a-8927-9b0ce2de9732.mp4';

  cashbackCards = [
    {
      title: 'TAXPAY.CASHBACK.LIMITS.TITLE',
      items: [
        {
          percent: '1%',
          text: 'TAXPAY.CASHBACK.LIMITS.ITEM1'
        }
      ]
    },
    {
      title: 'TAXPAY.CASHBACK.SOCIAL.TITLE',
      items: [
        {
          percent: '12%',
          text: 'TAXPAY.CASHBACK.SOCIAL.ITEM1'
        }
      ]
    }
  ];


}


