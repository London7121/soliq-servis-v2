// import { NgIf } from '@angular/common';
// import { Component, EventEmitter, Input, Output } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { TranslateModule } from '@ngx-translate/core';
// import { ButtonModule } from 'primeng/button';
// import { Dialog } from 'primeng/dialog';

// export interface OrderService {
//   id: string | number;
//   title: string;
//   phone: string;
//   ip_phone: string;
// }

// @Component({
//   selector: 'app-order-service-modal',
//   standalone: true,
//   imports: [FormsModule, ButtonModule, Dialog, NgIf, TranslateModule],
//   templateUrl: './order-service-modal.component.html',
//   styleUrl: './order-service-modal.component.css',
// })
// export class OrderServiceModalComponent {
//   @Input() visible = false;
//   @Input() service: OrderService | null = null;
//   @Input() submitting = false;

//   @Output() visibleChange = new EventEmitter<boolean>();
//   @Output() call = new EventEmitter<void>();
//   @Output() submit = new EventEmitter<string>();

//   callbackPhone = '';
//   callbackPhoneTouched = false;

//   close(): void {
//     this.visibleChange.emit(false);
//   }

//   onPhoneInput(event: Event): void {
//     const input = event.target as HTMLInputElement;

//     let digits = input.value.replace(/\D/g, '');

//     digits = digits.slice(0, 9);

//     let formatted = digits;

//     if (digits.length > 2) {
//       formatted = digits.slice(0, 2) + ' ' + digits.slice(2, 5);
//     }

//     if (digits.length > 5) {
//       formatted += ' ' + digits.slice(5, 7);
//     }

//     if (digits.length > 7) {
//       formatted += ' ' + digits.slice(7, 9);
//     }

//     input.value = formatted;
//     this.callbackPhone = digits;
//   }

//   submitCallback(): void {
//     this.callbackPhoneTouched = true;

//     if (this.callbackPhone.length !== 9 || this.submitting) {
//       return;
//     }

//     this.submit.emit(this.callbackPhone);
//   }
// }

import { NgIf } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';

export interface OrderService {
  id: string | number;
  title: string;
  phone: string;
  ip_phone: string;
}

@Component({
  selector: 'app-order-service-modal',
  standalone: true,
  imports: [FormsModule, ButtonModule, Dialog, NgIf, TranslateModule],
  templateUrl: './order-service-modal.component.html',
  styleUrl: './order-service-modal.component.css',
})
export class OrderServiceModalComponent implements OnChanges {
  @Input() visible = false;
  @Input() service: OrderService | null = null;
  @Input() submitting = false;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() call = new EventEmitter<void>();
  @Output() submit = new EventEmitter<string>();

  callbackPhone = '';
  callbackPhoneTouched = false;

  ngOnChanges(changes: SimpleChanges): void {
    // Modal har safar ochilganda telefonni reset qilish
    if (
      changes['visible'] &&
      changes['visible'].currentValue === true &&
      changes['visible'].previousValue !== true
    ) {
      this.callbackPhone = '';
      this.callbackPhoneTouched = false;
    }
  }

  close(): void {
    this.callbackPhone = '';
    this.callbackPhoneTouched = false;
    this.onDialogVisibleChange(false);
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

  submitCallback(): void {
    this.callbackPhoneTouched = true;

    if (this.callbackPhone.length !== 9 || this.submitting) {
      return;
    }

    this.submit.emit(this.callbackPhone);
  }

  onDialogVisibleChange(value: boolean): void {
    this.visible = value;
    this.visibleChange.emit(value);

    if (!value) {
      this.callbackPhone = '';
      this.callbackPhoneTouched = false;
    }
  }
}
