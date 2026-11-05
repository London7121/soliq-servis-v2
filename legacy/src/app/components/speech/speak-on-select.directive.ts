import { Directive, ElementRef, HostListener } from '@angular/core';
import { SpeechService } from '../../services/speech.service';

@Directive({
  selector: '[appSpeakOnSelect]',
  standalone: true,
})
export class SpeakOnSelectDirective {
  private icon?: HTMLElement;
  private selectedText = '';

  constructor(
    private el: ElementRef,
    private speech: SpeechService,
  ) {}

  @HostListener('mouseup')
  onSelect() {
    const text = window.getSelection()?.toString().trim();
    if (!text || text.length < 3) return;

    this.selectedText = text;
    this.showIcon();
  }

  private showIcon() {
    this.removeIcon();

    const range = window.getSelection()!.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    this.icon = document.createElement('span');
    this.icon.textContent = '🔊';
    this.icon.style.position = 'fixed';
    this.icon.style.top = `${rect.top - 28}px`;
    this.icon.style.left = `${rect.right + 6}px`;
    this.icon.style.cursor = 'pointer';
    this.icon.style.fontSize = '20px';
    this.icon.style.zIndex = '9999';

    this.icon.onclick = () => {
      this.speech.speak(this.selectedText);
      this.removeIcon();
    };

    document.body.appendChild(this.icon);
  }

  private removeIcon() {
    if (this.icon) {
      this.icon.remove();
      this.icon = undefined;
    }
  }
}
