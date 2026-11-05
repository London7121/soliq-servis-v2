import { Component } from '@angular/core';

@Component({
  selector: 'app-individuals',
  standalone: true,
  template: `<div class="container"><h1>Физические лица</h1></div>`,
  styles: [
    `
      .container {
        max-width: 1600px;
        margin: 0 auto;
        padding: 24px 16px;
      }
    `,
  ],
})
export class IndividualsComponent {}
