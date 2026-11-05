import { SurveyingService } from './../../../../services/surveying.service';
import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ServiceCard } from '../../../../services/surveying.service';

@Component({
  selector: 'app-services',
  imports: [NgFor, TranslateModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  serviceCards: ServiceCard[];

  constructor(
    private router: Router,
    private SurveyingService: SurveyingService,
  ) {
    this.serviceCards = this.SurveyingService.serviceCards;
  }

  goBack(): void {
    this.router.navigate(['/services/surveying']);
  }

  openApplicationById(item: ServiceCard): void {
    this.router.navigate(['/services/surveying/services-apply', item.id]);
  }
  openApplication(): void {
    this.router.navigate(['/services/surveying/services-apply']);
  }

  currencyFormat(num: number): string {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }
}
