import { create } from 'zustand';

/**
 * "Maxsus imkoniyatlar" (ko'zi ojizlar uchun versiya) sozlamalari.
 * `<html>` ga qo'llanadi — butun sayt (shu jumladan /en) birdaniga o'zgaradi:
 *   font-size: 100% | 115% | 130%   — Tailwind o'lchamlari rem'da, hammasi proporsional kattalashadi
 *   data-a11y-contrast              — yuqori kontrast (oq/qora, naqshlarsiz)
 *   data-a11y-gray                  — oq-qora rejim
 *   data-a11y-motion="off"          — animatsiyalar o'chiriladi
 * Sahifa chizilishidan oldin index.html dagi skript ham shu kalitdan o'qiydi (miltillash bo'lmasin).
 */
export type FontScale = 100 | 115 | 130;

export interface A11ySettings {
  fontScale: FontScale;
  contrast: boolean;
  grayscale: boolean;
  noMotion: boolean;
}

const STORAGE_KEY = 'a11y';

export const A11Y_DEFAULTS: A11ySettings = { fontScale: 100, contrast: false, grayscale: false, noMotion: false };

function read(): A11ySettings {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<A11ySettings> | null;
    if (!raw) return A11Y_DEFAULTS;
    return {
      fontScale: raw.fontScale === 115 || raw.fontScale === 130 ? raw.fontScale : 100,
      contrast: !!raw.contrast,
      grayscale: !!raw.grayscale,
      noMotion: !!raw.noMotion,
    };
  } catch {
    return A11Y_DEFAULTS;
  }
}

function apply(s: A11ySettings) {
  const html = document.documentElement;
  html.style.fontSize = s.fontScale === 100 ? '' : `${s.fontScale}%`;
  html.toggleAttribute('data-a11y-contrast', s.contrast);
  html.toggleAttribute('data-a11y-gray', s.grayscale);
  if (s.noMotion) html.setAttribute('data-a11y-motion', 'off');
  else html.removeAttribute('data-a11y-motion');
}

interface A11yState extends A11ySettings {
  update: (patch: Partial<A11ySettings>) => void;
  reset: () => void;
}

export const useA11yStore = create<A11yState>()((set, get) => {
  const save = (next: A11ySettings) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage bloklangan — sozlama faqat shu sessiyada ishlaydi */
    }
    apply(next);
    set(next);
  };

  const initial = read();
  apply(initial);

  return {
    ...initial,
    update: (patch) => {
      const { fontScale, contrast, grayscale, noMotion } = get();
      save({ fontScale, contrast, grayscale, noMotion, ...patch });
    },
    reset: () => save(A11Y_DEFAULTS),
  };
});

/** Biror sozlama yoqilganmi (tugmada belgi ko'rsatish uchun) */
export function isA11yActive(s: A11ySettings) {
  return s.fontScale !== 100 || s.contrast || s.grayscale || s.noMotion;
}
