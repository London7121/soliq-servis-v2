import { Component, inject } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-open-data-awards',
  standalone: true,
  imports: [CommonModule, TranslateModule,NgFor],
  templateUrl: './awards.component.html',
  styleUrl: './awards.component.css'
})
export class OpenDataAwardsComponent {
  activityKeys: string[] = [
    'ACTIVITY_1',
    'ACTIVITY_2',
    'ACTIVITY_3',
    'ACTIVITY_4',
    'ACTIVITY_5',
    'ACTIVITY_6',
    'ACTIVITY_7',
    'ACTIVITY_8',
    'ACTIVITY_9',
    'ACTIVITY_10',
    'ACTIVITY_11',
  ];
}


