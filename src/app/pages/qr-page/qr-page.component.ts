import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Tag } from "primeng/tag";

@Component({
  selector: 'app-qr-page',
  imports: [TranslateModule, Tag],
  templateUrl: './qr-page.component.html',
  styleUrl: './qr-page.component.css'
})
export class QrPageComponent {

}
