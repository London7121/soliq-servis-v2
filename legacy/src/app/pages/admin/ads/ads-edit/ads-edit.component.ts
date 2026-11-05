import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AdsService } from '../ads.service';
import { AdsApi } from '../../../../api/ads.api';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-ads-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, TranslateModule],
  templateUrl: './ads-edit.component.html',
  styleUrl: './ads-edit.component.css'
})
export class AdsEditComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private ads = inject(AdsService);
  private adsApi = inject(AdsApi);

  id = this.route.snapshot.paramMap.get('id');
  isEdit = !!this.id;
  previewUrl?: string;
  previewType: 'image' | 'video' | null = null;
  selectedFileName?: string;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    file: [null as File | null]
  });

  constructor() {
    if (this.isEdit && this.id) {
      const item = this.ads.getById(this.id);
      if (item) {
        this.form.patchValue({ name: item.name });
        this.previewUrl = item.fileUrl;
      }
    }
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;
    this.form.patchValue({ file });
    this.selectedFileName = file.name;
    const reader = new FileReader();
    reader.onload = () => { this.previewUrl = reader.result as string; };
    reader.readAsDataURL(file);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name } = this.form.value;
    const file = this.form.value.file as File | null;
    if (this.isEdit && this.id) {
      // Keep local update for now (no explicit admin edit endpoint provided)
      const fileUrl = this.previewUrl;
      this.ads.update(this.id, { name: name || '', fileUrl: fileUrl || undefined });
      this.router.navigate(['/admin', 'ads']);
    } else {
      // Create via backend JSON to match swagger fields
      const url = (name || '').toString();
      const body: any = { url, is_public: true };
      // If preview exists (after choosing file), use it as image for all locales (temporary)
      if (this.previewUrl) {
        body.image_ru = this.previewUrl;
        body.image_uz = this.previewUrl;
        body.image_en = this.previewUrl;
      }
      this.adsApi.createAdminJson(body).subscribe({
        next: () => this.router.navigate(['/admin', 'ads']),
        error: (err) => {
          console.error('Failed to create ad', err);
          this.router.navigate(['/admin', 'ads']);
        }
      });
    }
  }
}


