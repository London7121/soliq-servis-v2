import { SurveyingApi } from './../../../../api/surveying.api';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import {
  ServiceCard,
  SurveyingService,
} from '../../../../services/surveying.service';
import {
  District,
  Region,
  UZBEKISTAN_REGIONS1,
} from '../../../../others/region-data';

@Component({
  selector: 'app-services-apply',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    SelectModule,
    MultiSelectModule, // ✅ qo'shildi
    ButtonModule,
    CardModule,
    DividerModule,
    ToastModule,
  ],
  providers: [MessageService],
  templateUrl: './services-apply.component.html',
  styleUrl: './services-apply.component.css',
})
export class ServicesApplyComponent implements OnInit {
  form!: FormGroup;
  serviceCards: ServiceCard[] = [];
  isSubmitting = false;

  regions: Region[] = UZBEKISTAN_REGIONS1;
  filteredDistricts: District[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private messageService: MessageService,
    private surveyingService: SurveyingService,
    private surveyingApi: SurveyingApi, // ✅ kichik harf
  ) {}

  ngOnInit(): void {
    this.serviceCards = this.surveyingService.serviceCards;

    const id = Number(this.route.snapshot.paramMap.get('id'));
    const defaultService = this.surveyingService.getById(id);

    this.form = this.fb.group({
      // ✅ multiselect uchun [] array, Validators.required array uchun ham ishlaydi
      service: [defaultService ? [defaultService] : [], Validators.required],
      fullname: ['', [Validators.required, Validators.minLength(3)]],
      stir: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      region: [null, Validators.required],
      district: [{ value: null, disabled: true }, Validators.required],
      mineName: ['', [Validators.required, Validators.minLength(2)]],
      productName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
    });

    this.form.get('region')?.valueChanges.subscribe((region: Region | null) => {
      const districtControl = this.form.get('district');
      if (region) {
        this.filteredDistricts = region.districts;
        districtControl?.enable();
        districtControl?.reset();
      } else {
        this.filteredDistricts = [];
        districtControl?.disable();
        districtControl?.reset();
      }
    });
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/\D/g, '').slice(0, 9);
    this.form.get('phone')?.setValue(input.value, { emitEvent: false });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.isSubmitting = true;

    this.surveyingApi
      .surveyingApply({
        company_tin: raw.stir,
        company_name: raw.fullname,
        region: raw.region.name,
        district: raw.district.name,
        service_type: (raw.service as ServiceCard[]).map((s) => s.id),
        mine: raw.mineName,
        product: raw.productName,
        phone_number: '+998' + raw.phone,
      })
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Muvaffaqiyatli!',
            detail: "Arizangiz qabul qilindi. Tez orada siz bilan bog'lanamiz.",
            life: 4000,
          });
          setTimeout(() => {
            this.router.navigate(['/services/surveying/services']);
          }, 2000);
        },
        error: (err: any) => {
          this.isSubmitting = false;
          console.error(err);
        },
      });
  }

  goBack(): void {
    this.router.navigate(['/services/surveying/services']);
  }
}
