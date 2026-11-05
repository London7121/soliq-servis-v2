import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { ServicesComponentService } from '../../services/service-component.service';
import { Router, RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { Skeleton } from 'primeng/skeleton';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-services-component',
  imports: [ Button, NgIf, Skeleton, TranslateModule, RouterLink, NgFor],
  templateUrl: './services-component.component.html',
  styleUrl: './services-component.component.css',
})
export class ServicesComponentComponent {
  constructor(
    private router: Router,
    private servicesService: ServicesComponentService,
  ) {}

  services: any[] = [];
  loading = true;

  responsiveOptions = [
    { breakpoint: '1521px', numVisible: 3, numScroll: 3},
    // { breakpoint: '1521px', numVisible: 4, numScroll: 4 },
    { breakpoint: '1600px', numVisible: 3, numScroll: 3 },
    { breakpoint: '1024px', numVisible: 2, numScroll: 2 },
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
  ];

  goToAllServices() {
    this.router.navigate(['/all-services']);
  }

  ngOnInit(): void {
    this.servicesService.getServices().then((services) => {
      setTimeout(() => {
        this.services = services;
        this.loading = false;
      }, 1000);
    });
  }

  isPrimeIcon(icon: string): boolean {
    return icon?.startsWith('pi ');
  }
}
