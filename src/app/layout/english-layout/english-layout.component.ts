import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../pages-en/navbar/navbar.component';
import { FooterComponent } from '../../pages-en/footer/footer.component';

@Component({
  selector: 'app-english-layout',
  standalone: true,
  templateUrl: './english-layout.component.html',
  imports: [RouterModule, NavbarComponent, FooterComponent],
  styleUrl: './english-layout.component.css',
})
export class EnglishLayoutComponent {}
