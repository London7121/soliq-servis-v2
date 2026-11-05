// import { Injectable } from "@angular/core";

// @Injectable({
//   providedIn: 'root',
// })
// export class SpeechService {
//   private voices: SpeechSynthesisVoice[] = [];

//   constructor() {
//     this.loadVoices();
//     window.speechSynthesis.onvoiceschanged = () => {
//       this.loadVoices();
//     };
//   }

//   private loadVoices() {
//     this.voices = window.speechSynthesis.getVoices();
//   }

//   speak(text: string) {
//     if (!text) return;

//     const utterance = new SpeechSynthesisUtterance(text);

//     let voice =
//       this.voices.find((v) => v.lang.toLowerCase().includes('uz')) ||
//       this.voices.find((v) => v.lang.toLowerCase().includes('tr')) ||
//       this.voices.find((v) => v.lang.toLowerCase().includes('ru')) ||
//       this.voices.find((v) => v.lang.toLowerCase().includes('en'));

//     if (voice) {
//       utterance.voice = voice;
//       utterance.lang = voice.lang;
//     }

//     window.speechSynthesis.cancel();
//     window.speechSynthesis.speak(utterance);
//   }
// }

import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SpeechService {
  private voices: SpeechSynthesisVoice[] = [];
  private voicesReady = false;

  constructor() {
    this.loadVoices();
  }

  private loadVoices() {
    const synth = window.speechSynthesis;

    const setVoices = () => {
      this.voices = synth.getVoices();
      this.voicesReady = this.voices.length > 0;
    };

    setVoices();

    synth.onvoiceschanged = () => {
      setVoices();
    };
  }

  speak(text: string) {
    if (!text?.trim()) return;

    const synth = window.speechSynthesis;

    // oldingi gapni tozalaymiz
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text.trim());

    // 🔍 tilni taxminan aniqlash
    utterance.lang = this.detectLang(text);

    // 🎙️ eng sifatli voice tanlash
    const voice =
      this.voices.find(
        (v) => v.name.includes('Google') && v.lang === utterance.lang,
      ) ||
      this.voices.find((v) => v.name.includes('Google')) ||
      this.voices.find((v) =>
        v.lang.startsWith(utterance.lang.split('-')[0]),
      ) ||
      this.voices[0];

    if (voice) utterance.voice = voice;

    utterance.rate = 1;
    utterance.pitch = 1.0;
    utterance.volume = 1;

    synth.speak(utterance);
  }

  stop() {
    window.speechSynthesis.cancel();
  }

  private detectLang(text: string): string {
    if (/[а-яА-ЯёЁ]/.test(text)) return 'ru-RU';
    if (/[a-zA-Z]/.test(text)) return 'en-US';

    return 'en-US';
  }
}
