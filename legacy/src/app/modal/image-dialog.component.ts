import { Component, Input } from '@angular/core';
import { NbButtonModule, NbCardModule, NbIconModule } from '@nebular/theme';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-image-dialog',
  standalone: true,
  imports: [NbCardModule, NbButtonModule, NbIconModule, NgIf],
  templateUrl: './image-dialog.component.html',
  styleUrls: ['./image-dialog.component.css'],
})
export class ImageDialogComponent {
  @Input() src!: string;
}
 