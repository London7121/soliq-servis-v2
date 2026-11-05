import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-btn',
  imports: [Button, RouterLink],
  templateUrl: './home-btn.component.html',
  styleUrl: './home-btn.component.css',
})
export class HomeBtnComponent {}
