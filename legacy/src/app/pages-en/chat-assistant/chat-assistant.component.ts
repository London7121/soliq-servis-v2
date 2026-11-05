import { Component } from '@angular/core';
import { GeminiService } from '../../services/gemini.service';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

interface Msg {
  role: 'user' | 'bot';
  text: string;
}

@Component({
  selector: 'app-chat-assistant',
  imports:[FormsModule,NgFor,NgIf],
  templateUrl: './chat-assistant.component.html',
  styleUrl: './chat-assistant.component.css',
})
export class ChatAssistantComponent {
  constructor(private gemini: GeminiService) {}

  isOpen = false;
  loading = false;
  input = '';

  messages: Msg[] = [
    {
      role: 'bot',
      text: 'Welcome! I am your Tax Free Uzbekistan assistant.',
    },
  ];

  toggle() {
    this.isOpen = !this.isOpen;
  }

  async send() {
    const msg = this.input.trim();
    if (!msg || this.loading) return;

    this.messages.push({ role: 'user', text: msg });
    this.input = '';
    this.loading = true;

    const res = await this.gemini.ask(msg);

    this.messages.push({ role: 'bot', text: res });
    this.loading = false;
  }
}
