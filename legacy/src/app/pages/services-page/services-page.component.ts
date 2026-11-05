import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SkeletonModule } from 'primeng/skeleton';
import { ServicesComponentService } from '../../services/service-component.service';
import { NgFor, NgIf } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-services-page',
  imports: [RouterLink, NgFor, SkeletonModule, NgIf, TranslateModule],
  templateUrl: './services-page.component.html',
  styleUrl: './services-page.component.css',
})
export class ServicesPageComponent implements OnInit {
  services: any[] = [];
  loading = true;

  constructor(
    private router: Router,
    private servicesService: ServicesComponentService,
  ) {}

  ngOnInit(): void {
    this.servicesService.getServices().then((services) => {
      setTimeout(() => {
        this.services = services;
        this.loading = false;
      }, 1100);
    });
  }
  isPrimeIcon(icon: string): boolean {
    return icon?.startsWith('pi ');
  }
}
