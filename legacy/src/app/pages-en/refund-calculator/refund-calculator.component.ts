import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-refund-calculator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './refund-calculator.component.html',
  styleUrl: './refund-calculator.component.css',
})
export class RefundCalculatorComponent implements OnInit {
  uzs: number | null = null;
  usd: number | null = null;
  eur: number | null = null;

  uzsDisplay = '';
  usdDisplay = '';
  eurDisplay = '';

  rateDate = '';
  usdRate = 0;
  eurRate = 0;

  minAmount = 300000;

  vat = 0.12;
  refundPercent = 0.85;
  selectedMethod: 'cash' | 'card' = 'cash';

  currencies: any[] = [];

  get isInvalid(): boolean {
    return this.uzs !== null && this.uzs < this.minAmount;
  }

  ngOnInit() {
    this.getRates();
  }

  async getRates() {
    try {
      const res = await fetch('https://cbu.uz/uz/arkhiv-kursov-valyut/json/');
      const data = await res.json();

      const usd = data.find((c: any) => c.Ccy === 'USD');
      const eur = data.find((c: any) => c.Ccy === 'EUR');

      this.usdRate = Number(usd.Rate);
      this.eurRate = Number(eur.Rate);
      this.rateDate = usd.Date;

      this.currencies = [
        {
          Ccy: 'USD',
          Rate: Number(usd.Rate),
          Diff: Number(usd.Diff),
          flag: 'fi-us',
          Date: usd.Date,
        },
        {
          Ccy: 'EUR',
          Rate: Number(eur.Rate),
          Diff: Number(eur.Diff),
          flag: 'fi-eu',
          Date: eur.Date,
        },
      ];
    } catch (err) {
      console.error('Failed to fetch rates:', err);
    }
  }

  onUzsInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const digits = input.value.replace(/\D/g, '');

    if (!digits) {
      this.clearAll();
      return;
    }

    this.uzs = Number(digits);
    this.uzsDisplay = this.formatIntegerWithSpaces(this.uzs);

    this.updateFromUzs();
  }

  onUsdInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const normalized = this.normalizeDecimalInput(input.value);

    if (!normalized) {
      this.usd = null;
      this.usdDisplay = '';
      this.uzs = null;
      this.eur = null;
      this.uzsDisplay = '';
      this.eurDisplay = '';
      return;
    }

    this.usd = Number(normalized);
    this.usdDisplay = this.formatInputDecimal(normalized);

    this.updateFromUsd();
  }

  onEurInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const normalized = this.normalizeDecimalInput(input.value);

    if (!normalized) {
      this.eur = null;
      this.eurDisplay = '';
      this.uzs = null;
      this.usd = null;
      this.uzsDisplay = '';
      this.usdDisplay = '';
      return;
    }

    this.eur = Number(normalized);
    this.eurDisplay = this.formatInputDecimal(normalized);

    this.updateFromEur();
  }

  updateFromUzs() {
    if (!this.uzs || !this.usdRate || !this.eurRate) {
      this.usd = null;
      this.eur = null;
      this.usdDisplay = '';
      this.eurDisplay = '';
      return;
    }

    this.usd = +(this.uzs / this.usdRate).toFixed(2);
    this.eur = +(this.uzs / this.eurRate).toFixed(2);

    this.usdDisplay = this.formatNumberForView(this.usd);
    this.eurDisplay = this.formatNumberForView(this.eur);
  }

  updateFromUsd() {
    if (!this.usd || !this.usdRate || !this.eurRate) {
      this.uzs = null;
      this.eur = null;
      this.uzsDisplay = '';
      this.eurDisplay = '';
      return;
    }

    this.uzs = +(this.usd * this.usdRate).toFixed(0);
    this.eur = +(this.uzs / this.eurRate).toFixed(2);

    this.uzsDisplay = this.formatIntegerWithSpaces(this.uzs);
    this.eurDisplay = this.formatNumberForView(this.eur);
  }

  updateFromEur() {
    if (!this.eur || !this.usdRate || !this.eurRate) {
      this.uzs = null;
      this.usd = null;
      this.uzsDisplay = '';
      this.usdDisplay = '';
      return;
    }

    this.uzs = +(this.eur * this.eurRate).toFixed(0);
    this.usd = +(this.uzs / this.usdRate).toFixed(2);

    this.uzsDisplay = this.formatIntegerWithSpaces(this.uzs);
    this.usdDisplay = this.formatNumberForView(this.usd);
  }

  clearAll() {
    this.uzs = null;
    this.usd = null;
    this.eur = null;

    this.uzsDisplay = '';
    this.usdDisplay = '';
    this.eurDisplay = '';
  }

  formatIntegerWithSpaces(value: number | null): string {
    if (value === null || isNaN(value)) return '';
    return Math.round(value)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  formatInputDecimal(value: string): string {
    const parts = value.split('.');
    const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    if (parts.length === 1) {
      return integerPart;
    }

    return `${integerPart}.${parts[1]}`;
  }

  // Hisob-kitob natijasini ko‘rsatish uchun
  formatNumberForView(value: number | null): string {
    if (value === null || isNaN(value)) return '';

    const [integerPart, decimalPart] = value.toFixed(2).split('.');
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    return `${formattedInteger}.${decimalPart}`;
  }

  normalizeDecimalInput(value: string): string {
    let cleaned = value.replace(/\s/g, '').replace(/,/g, '.');
    cleaned = cleaned.replace(/[^\d.]/g, '');

    const firstDotIndex = cleaned.indexOf('.');
    if (firstDotIndex !== -1) {
      const beforeDot = cleaned.slice(0, firstDotIndex + 1);
      const afterDot = cleaned.slice(firstDotIndex + 1).replace(/\./g, '');
      cleaned = beforeDot + afterDot;
    }

    return cleaned;
  }

  calculateRefund(value: number | null, type: 'uzs' | 'usd' | 'eur'): number {
    if (value === null) return 0;

    if (type === 'uzs' && value < this.minAmount) return 0;

    if (
      (type === 'usd' || type === 'eur') &&
      (this.uzs === null || this.uzs < this.minAmount)
    ) {
      return 0;
    }

    return +((value - value / 1.12) * this.refundPercent).toFixed(2);
    // return +(value * this.vat * this.refundPercent).toFixed(2);
  }

  selectMethod(method: 'cash' | 'card') {
    this.selectedMethod = method;
    this.refundPercent = method === 'cash' ? 0.85 : 0.85;
  }

  getDiffClass(diff: number | string) {
    const d = Number(diff);
    if (d > 0) return 'diff-up';
    if (d < 0) return 'diff-down';
    return 'diff-neutral';
  }
}
