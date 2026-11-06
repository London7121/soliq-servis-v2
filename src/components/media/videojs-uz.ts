import { registerI18n, type Translations } from '@videojs/react/i18n';

/**
 * Video.js player'ining o'zbekcha matnlari (rasmiy paketda o'zbek tili yo'q).
 * Yozilmagan kalitlar avtomatik inglizchadan olinadi.
 */
const uz = {
  buttons: {
    play: 'Ijro etish',
    pause: 'Pauza',
    replay: 'Qayta ijro etish',
    mute: 'Ovozni o‘chirish',
    unmute: 'Ovozni yoqish',
  },
  seek: {
    forward: '{seconds} soniya oldinga',
    backward: '{seconds} soniya orqaga',
  },
  fullscreen: {
    enter: 'To‘liq ekran',
    exit: 'To‘liq ekrandan chiqish',
  },
  captions: {
    enable: 'Subtitrlarni yoqish',
    disable: 'Subtitrlarni o‘chirish',
  },
  pip: {
    enter: 'Rasm ichida rasm',
    exit: 'Rasm ichida rasmni yopish',
  },
  slider: { seek: 'O‘tkazish' },
  time: {
    current: 'Joriy vaqt',
    duration: 'Davomiyligi',
    remaining: 'Qolgan vaqt',
    position: '{current} / {duration}',
  },
  playback: { rate: 'Ijro tezligi, {rate}' },
  volume: {
    mutedValue: '{percent}, ovozsiz',
    muted: 'Ovozsiz',
    label: 'Ovoz balandligi',
    value: 'Ovoz {value}',
  },
  status: {
    paused: 'Pauzada',
    playing: 'Ijro etilmoqda',
    fullscreen: 'To‘liq ekran',
    seekedTo: '{time} ga o‘tildi',
  },
  container: { label: 'Video pleer' },
  errors: {
    network: 'Tarmoq yoki server muammosi tufayli videoni yuklab bo‘lmadi.',
    source: 'Videoni yuklab bo‘lmadi. U mavjud emas yoki brauzeringiz bu formatni qo‘llab-quvvatlamaydi.',
    decode: 'Videoni ijro etib bo‘lmadi. Fayl shikastlangan yoki format qo‘llab-quvvatlanmaydi.',
    unplayable: 'Bu video pleer tomonidan qo‘llab-quvvatlanmaydi.',
    title: 'Nimadir noto‘g‘ri ketdi.',
    unexpected: 'Kutilmagan xatolik yuz berdi.',
  },
} satisfies Partial<Translations>;

registerI18n('uz', uz as Partial<Translations>);
