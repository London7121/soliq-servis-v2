import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ChartModule } from "primeng/chart";
import { Dialog } from "primeng/dialog";
import { TranslateModule } from '@ngx-translate/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-performance-stats-modal',
  imports: [ChartModule, Dialog, TranslateModule, NgFor],
  templateUrl: './performance-stats-modal.component.html',
  styleUrl: './performance-stats-modal.component.css'
})
export class PerformanceStatsModalComponent {
  @Input() visible = false;
  @Output() closed = new EventEmitter<void>();

  stats = [
    {
      value: '807 222',
      labelKey: 'HOME.STATS.E_INVOICE_USERS',
      icon: 'pi pi-users',
      color: '#2563eb'
    },
    {
      value: '589 806',
      labelKey: 'HOME.STATS.REGIONAL_SERVICES',
      icon: 'pi pi-calendar',
      color: '#16a34a'
    },
    {
      value: '946 760',
      labelKey: 'HOME.STATS.CALLS_TOTAL',
      icon: 'pi pi-phone',
      color: '#f97316'
    }
  ];

  chartData = {
    labels: ['E-Invoice', 'Regional', 'Calls'],
    datasets: [
      {
        data: [807222, 589806, 946760],
        backgroundColor: ['#2563eb', '#16a34a', '#f97316']
      }
    ]
  };

  chartOptions = {
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

 close() {
    this.visible = false;
    this.closed.emit();
  }
}
