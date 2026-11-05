import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GeminiService {
  async ask(question: string): Promise<string> {
    // TEMP MOCK
    await new Promise((r) => setTimeout(r, 900));

    return 'Demo response for: ' + question;

    // KEYIN REAL API ulaysiz
  }
}
