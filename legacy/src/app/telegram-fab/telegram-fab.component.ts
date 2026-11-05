import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-telegram-fab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './telegram-fab.component.html',
  styleUrls: ['./telegram-fab.component.css']
})
export class TelegramFabComponent {
  @Input() username = 'your_bot_or_channel';
  @Input() text = '';
  @Input() bottom = '20px';
  @Input() right = '20px';
  @Input() showBadge = false;

  openTelegram() {
    if (!this.username) return;
    const webLink = `https://t.me/soliqservis`;
    setTimeout(() => {
      try {
        window.open(webLink, '_blank');
      } catch (e) {
        console.log(e)
      }
    }, 400);
  }
}
