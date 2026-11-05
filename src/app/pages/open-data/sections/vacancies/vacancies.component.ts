import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-open-data-vacancies',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './vacancies.component.html',
  styleUrl: './vacancies.component.css'
})
export class OpenDataVacanciesComponent {
  positions = [
    { key: 'PAY_MAKETING' },
    { key: 'TAX_INFO' },
    { key: 'PAY_PHONE' },
    { key: 'INFO_PAY' },
    { key: 'TAX_FREE' },
    { key: 'HELP_WORKER' },
    { key: 'REGION_WORKER' },
    { key: 'IS_SECURITY_SPECIALIST' },
    { key: 'STRATEGY_HEAD' },
    { key: 'SURVEY_SPECIALIST' },
    { key: 'DIGITIZATION_SPECIALIST' }
  ];
}


