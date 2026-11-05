import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputNumberModule } from 'primeng/inputnumber';
import { TabsModule } from 'primeng/tabs';
import { FileUploadModule, FileUploadHandlerEvent } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';

import { ProductAndServicesApi } from '../../../api/productAndServices/product-and-services.api';
import {
  CreateOrUpdateServiceRequest,
  ServiceItem,
} from '../../../models/product-and-services.model';
import { Select } from 'primeng/select';
import { TranslateModule } from '@ngx-translate/core';
import { Image } from "primeng/image";

@Component({
  selector: 'app-product-and-services-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    InputTextModule,
    TextareaModule,
    ButtonModule,
    ToggleSwitchModule,
    InputNumberModule,
    TabsModule,
    FileUploadModule,
    Select,
    TranslateModule,
    Image
],
  templateUrl: './product-and-services-form.component.html',
  styleUrl: './product-and-services-form.component.css',
})
export class ProductAndServicesFormComponent implements OnChanges {
  private readonly api = inject(ProductAndServicesApi);
  private readonly messageService = inject(MessageService);

  @Input() visible = false;
  @Input() editItem: ServiceItem | null = null;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() saved = new EventEmitter<void>();

  saving = false;
  uploadingImage = false;

  callbackPhone = '';
  callbackPhoneTouched = false;

  model: CreateOrUpdateServiceRequest = this.emptyModel();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editItem']) {
      this.model = this.editItem
        ? this.mapToModel(this.editItem)
        : this.emptyModel();
    }
  }

  kindOptions = [
    { label: 'Bepul', value: 'free' },
    { label: 'Pullik', value: 'paid' },
    // { label: 'Sotuv', value: 'sale' },
  ];

  private emptyModel(): CreateOrUpdateServiceRequest {
    return {
      id: 0,
      name_uz: '',
      name_ru: '',
      name_en: '.',
      description_uz: '',
      description_ru: '',
      description_en: '.',
      advantages_uz: '',
      advantages_ru: '',
      advantages_en: '.',
      audience_uz: '',
      audience_ru: '',
      audience_en: '.',
      requirements_uz: '',
      requirements_ru: '',
      requirements_en: '.',
      price_uz: '',
      price_ru: '',
      price_en: '.',
      contact_email: '',
      contact_phone: '',
      ip_phone: '',
      procurement_url: '',
      image: '',
      kind: '',
      is_public: true,
      position: 0,
    };
  }

  private mapToModel(item: ServiceItem): CreateOrUpdateServiceRequest {
    const { created_at, updated_at, ...rest } = item;
    return { ...rest };
  }

  get isEdit(): boolean {
    return this.model.id > 0;
  }

  onFileSelect(event: FileUploadHandlerEvent): void {
    const file = event.files?.[0];
    if (!file) return;

    this.uploadingImage = true;
    this.api.uploadFile(file).subscribe({
      next: (res) => {
        this.model.image = res.data.url;
        this.uploadingImage = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Yuklandi',
          detail: 'Rasm muvaffaqiyatli yuklandi',
        });
      },
      error: () => {
        this.uploadingImage = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: 'Rasm yuklashda xatolik',
        });
      },
    });
  }

  // onSave(): void {
  //   if (!this.model.name_uz) {
  //     this.messageService.add({
  //       severity: 'warn',
  //       summary: 'Diqqat',
  //       detail: "Nomi (UZ) maydonini to'ldiring",
  //     });
  //     return;
  //   }

  //   this.saving = true;
  //   this.api.createOrUpdate(this.model).subscribe({
  //     next: () => {
  //       this.saving = false;
  //       this.messageService.add({
  //         severity: 'success',
  //         summary: 'Muvaffaqiyatli',
  //         detail: this.isEdit ? 'Yangilandi' : 'Yaratildi',
  //       });
  //       this.close();
  //       this.saved.emit();
  //     },
  //     error: () => {
  //       this.saving = false;
  //       this.messageService.add({
  //         severity: 'error',
  //         summary: 'Xatolik',
  //         detail: 'Saqlashda xatolik yuz berdi',
  //       });
  //     },
  //   });
  // }

  onSave(): void {
    if (!this.model.name_uz) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Diqqat',
        detail: "Nomi (UZ) maydonini to'ldiring",
      });
      return;
    }

    // Telefon raqamni +998 bilan yuborish
    const phone = this.callbackPhone ? `+998${this.callbackPhone}` : '';

    const payload: CreateOrUpdateServiceRequest = {
      ...this.model,
      contact_phone: phone,
    };

    this.saving = true;

    this.api.createOrUpdate(payload).subscribe({
      next: () => {
        this.saving = false;

        this.messageService.add({
          severity: 'success',
          summary: 'Muvaffaqiyatli',
          detail: this.isEdit ? 'Yangilandi' : 'Yaratildi',
        });

        this.close();
        this.saved.emit();
      },
      error: () => {
        this.saving = false;

        this.messageService.add({
          severity: 'error',
          summary: 'Xatolik',
          detail: 'Saqlashda xatolik yuz berdi',
        });
      },
    });
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;

    let digits = input.value.replace(/\D/g, '');

    digits = digits.slice(0, 9);

    let formatted = digits;

    if (digits.length > 2) {
      formatted = digits.slice(0, 2) + ' ' + digits.slice(2, 5);
    }

    if (digits.length > 5) {
      formatted += ' ' + digits.slice(5, 7);
    }

    if (digits.length > 7) {
      formatted += ' ' + digits.slice(7, 9);
    }

    input.value = formatted;
    this.callbackPhone = digits;
  }

  onIpPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;

    const digits = input.value.replace(/\D/g, '').slice(0, 5);

    input.value = digits;
    (this.model as { ip_phone: string }).ip_phone = digits;
  }
}
