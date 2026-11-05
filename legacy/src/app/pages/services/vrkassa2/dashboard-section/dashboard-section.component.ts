import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-section',
  imports: [],
  templateUrl: './dashboard-section.component.html',
  styleUrl: './dashboard-section.component.css'
})
export class DashboardSectionComponent {
    constructor(private router: Router) {}
  goBack(): void {
  this.router.navigate(['/services/virtual-cashbox']);
}

  sectionDashboardData = {
    titlePrefix: 'Real vaqtda',
    titleAccent: 'nazorat qiling',
    subtitle:
      "Biznesingizning barcha ko'rsatkichlari boshqaruv panelida kuzatib boring",
    image: 'assets/images/vr-kassa/Bosh sahifa (3) 1.png',
    imageAlt: 'POS Virtual Kassa dashboard',
  };
}
