import { Component, Input } from '@angular/core';
import { ADMIN_ICONS, AdminIconName } from './icons';

@Component({
  selector: 'app-admin-icon',
  standalone: true,
  template: ` <span class="admin-icon" [innerHTML]="icon"></span> `,
  styles: [
    `
      .admin-icon {
        display: flex;
        width: 20px;
        height: 20px;
        flex-shrink: 0;
      }

      .admin-icon svg {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class AdminIconComponent {
  @Input({ required: true })
  name!: AdminIconName;

  get icon(): string {
    return ADMIN_ICONS[this.name];
  }
}
