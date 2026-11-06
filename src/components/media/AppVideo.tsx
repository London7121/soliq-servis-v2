import type { CSSProperties } from 'react';
import '@videojs/react/video/skin.css';
import { Video, VideoPlayer, VideoSkin } from '@videojs/react/video';
import { I18nProvider } from '@videojs/react/i18n';
import { useLanguageStore } from '@/stores/language.store';
import './videojs-uz';

interface AppVideoProps {
  src: string;
  /** Ijrodan oldin ko'rinadigan rasm */
  poster?: string;
  title?: string;
  autoPlay?: boolean;
  className?: string;
}

/**
 * Saytdagi barcha videolar uchun yagona player — Video.js 10 (@videojs/react).
 * Brend rangi, Inter shrifti va burchaklar shu yerda sozlanadi; tugma matnlari sayt tilida.
 */
const SKIN_STYLE = {
  width: '100%',
  height: '100%',
  // Vertikal (telefon) videolar ham 16:9 ramkada, kesilmasdan ko'rinadi
  '--media-object-fit': 'contain',
  '--media-accent-color': '#2563eb',
  '--media-accent-text-color': '#ffffff',
  '--media-border-radius': '1.25rem',
  '--media-border-color': 'transparent',
  '--media-font-family': "Inter, ui-sans-serif, system-ui, sans-serif",
} as CSSProperties;

export function AppVideo({ src, poster, title, autoPlay, className = '' }: AppVideoProps) {
  const lang = useLanguageStore((s) => s.lang);

  return (
    <I18nProvider locale={lang}>
      {/* Ramka nisbati doim 16:9 — video o'lchamiga qarab cho'zilib ketmaydi */}
      <div className={`aspect-video w-full overflow-hidden rounded-[1.25rem] bg-black shadow-[var(--shadow-card)] ${className}`}>
        <VideoPlayer poster={poster}>
          <VideoSkin style={SKIN_STYLE}>
            <Video src={src} playsInline preload="metadata" autoPlay={autoPlay} title={title} />
          </VideoSkin>
        </VideoPlayer>
      </div>
    </I18nProvider>
  );
}
