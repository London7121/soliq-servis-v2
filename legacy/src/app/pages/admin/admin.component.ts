import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ADMIN_MENU } from './admin-menu.data';
import { AdminIconComponent } from './icons/admin-icon.component';
import { TokenStorageService } from '../../services/token-storage.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    TranslateModule,
    AdminIconComponent,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  private tokenStorage = inject(TokenStorageService);
  private router = inject(Router);

  readonly menu = ADMIN_MENU;

  logout(): void {
    this.tokenStorage.clear();
    this.router.navigate(['/'], { replaceUrl: true });
  }
}
