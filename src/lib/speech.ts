import { useEffect, useState } from 'react';
import type { Lang } from '@/stores/language.store';

/**
 * "O'qib berish" — brauzerning o'z ovoz sintezi (Web Speech API), qo'shimcha xizmatsiz.
 * Belgilangan matn bo'lsa — o'shani, bo'lmasa sahifaning asosiy (<main>) matnini o'qiydi.
 * Uzun matn gaplarga bo'linib navbat bilan o'qiladi: Chrome bitta uzun so'zlashuvni ~15 s da to'xtatib qo'yadi.
 * Tanlangan til ovozi qurilmada bo'lmasa — o'qilmaydi (o'zbekcha matnni ruscha ovoz bilan buzib o'qimaslik uchun).
 */
const LANG_CODE: Record<Lang, string> = { uz: 'uz', ru: 'ru', en: 'en' };

export const speechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Ovozlar ro'yxati ba'zi brauzerlarda kechikib yuklanadi */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const voices = speechSynthesis.getVoices();
  if (voices.length) return Promise.resolve(voices);
  return new Promise((resolve) => {
    const done = () => resolve(speechSynthesis.getVoices());
    speechSynthesis.addEventListener('voiceschanged', done, { once: true });
    setTimeout(done, 1500);
  });
}

export async function findVoice(lang: Lang): Promise<SpeechSynthesisVoice | null> {
  const voices = await loadVoices();
  const code = LANG_CODE[lang];
  return voices.find((v) => v.lang.toLowerCase().startsWith(code) && v.localService) ?? voices.find((v) => v.lang.toLowerCase().startsWith(code)) ?? null;
}

function textToRead(): string {
  const selected = window.getSelection()?.toString().trim();
  if (selected) return selected;
  const main = document.querySelector('main');
  return (main?.innerText ?? document.body.innerText).replace(/\s+\n/g, '\n').trim();
}

/** Gaplarga bo'lish (har bo'lak ko'pi bilan ~220 belgi) */
function chunk(text: string): string[] {
  const sentences = text.split(/(?<=[.!?…])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
  const out: string[] = [];
  for (const s of sentences) {
    if (s.length <= 220) out.push(s);
    else out.push(...(s.match(/.{1,220}(\s|$)/g) ?? [s]).map((p) => p.trim()));
  }
  return out;
}

type Listener = (speaking: boolean) => void;
const listeners = new Set<Listener>();
let speaking = false;
const setSpeaking = (v: boolean) => {
  speaking = v;
  listeners.forEach((l) => l(v));
};

export function stopSpeaking() {
  if (!speechSupported()) return;
  speechSynthesis.cancel();
  setSpeaking(false);
}

/** @returns false — shu til uchun ovoz topilmadi */
export async function speakPage(lang: Lang): Promise<boolean> {
  if (!speechSupported()) return false;
  const voice = await findVoice(lang);
  if (!voice) return false;
  stopSpeaking();
  const parts = chunk(textToRead());
  if (!parts.length) return true;
  setSpeaking(true);
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.95;
    if (i === parts.length - 1) u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    speechSynthesis.speak(u);
  });
  return true;
}

export function useSpeaking() {
  const [value, setValue] = useState(speaking);
  useEffect(() => {
    listeners.add(setValue);
    return () => void listeners.delete(setValue);
  }, []);
  return value;
}
