import { Component } from '@angular/core';
import {
  RouterModule,
  RouterOutlet,
  // RouterLink,
  // RouterLinkActive,
} from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';
import { PanelMenuModule } from 'primeng/panelmenu';
import { TranslateModule } from '@ngx-translate/core';
import { AdminIconComponent } from '../../pages/admin/icons/admin-icon.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css',
  imports: [
    RouterModule,
    RouterOutlet,
    // RouterLink,
    // RouterLinkActive,
    ButtonModule,
    MenubarModule,
    PanelMenuModule,
    TranslateModule,
    AdminIconComponent
],
})
export class AdminLayoutComponent {
  constructor() {}

  menuItems = [
    {
      label: 'News',
      icon: 'pi pi-newspaper',
      routerLink: '/news-list',
    },
    {
      label: 'Ads',
      icon: 'pi pi-bullhorn',
      routerLink: '/ads',
    },
    {
      label: 'Vacancies',
      icon: 'pi pi-briefcase',
      routerLink: '/vacancy-admin',
    },
    {
      label: 'Videos',
      icon: 'pi pi-video',
      routerLink: '/videos',
    },
    {
      label: 'VR-Kassa',
      icon: 'pi pi-desktop',
      routerLink: '/vr-kassa',
    },
  ];
}
