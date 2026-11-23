import { useState, type ReactNode } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { YoutubeIcon } from '@/components/ui/SocialLinks';
import { AppVideo } from './AppVideo';

export interface GalleryVideo {
  title: string;
  url: string;
  type: 'mp4' | 'youtube';
  description?: string;
  poster?: string;
}

const youtubeThumb = (url: string) => `https://img.youtube.com/vi/${new URL(url).searchParams.get('v')}/hqdefault.jpg`;

/**
 * Video galereya: barcha videolar kartochkalar setkasida.
 * Boshida kadr-eskiz turadi; bosilganda o'sha kartochkaning o'zida Video.js player ochilib ijro etiladi.
 * Bir vaqtda bitta video o'ynaydi — boshqasi bosilsa, oldingisi eskizga qaytadi.
 * YouTube videolari YouTube'da ochiladi.
 */
export function VideoGallery({ videos, renderDescription }: { videos: GalleryVideo[]; renderDescription?: (video: GalleryVideo) => ReactNode }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {videos.map((video, i) => (
        <Reveal key={video.url} delay={Math.min(i, 6) * 50} className="card card-hover flex flex-col overflow-hidden">
          <div className="p-2 pb-0">
            {video.type === 'youtube' ? (
              <a href={video.url} target="_blank" rel="noopener noreferrer" className="group relative block aspect-video overflow-hidden rounded-[1rem] bg-black">
                <img src={youtubeThumb(video.url)} alt="" loading="lazy" className="size-full object-cover opacity-90 transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/30">
                  <YoutubeIcon className="size-16 text-red-600 drop-shadow-[var(--shadow-card-hover)] transition group-hover:scale-110" />
                </span>
              </a>
            ) : playing === video.url ? (
              <AppVideo src={video.url} poster={video.poster} title={video.title} autoPlay />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(video.url)}
                aria-label={`Ijro etish: ${video.title}`}
                className="group relative block aspect-video w-full overflow-hidden rounded-lg bg-brand-950"
              >
                {video.poster ? (
                  <img src={video.poster} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  // Kadr-eskiz: brauzer faqat metadata va 1-soniyani yuklaydi
                  <video src={`${video.url}#t=1`} preload="metadata" muted playsInline className="size-full object-contain transition duration-500 group-hover:scale-105" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent transition group-hover:from-brand-950/80" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-16 place-items-center rounded-full bg-tilla-300 text-brand-950 shadow-2xl ring-8 ring-tilla-300/25 transition duration-300 group-hover:scale-110 group-hover:ring-tilla-300/40">
                    <Play className="ml-1 size-7 fill-current" />
                  </span>
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display leading-snug font-semibold text-ink">{video.title}</h3>
            {renderDescription
              ? renderDescription(video)
              : video.description && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{video.description}</p>}
            {video.type === 'youtube' && (
              <span className="mt-auto flex items-center gap-1 pt-3 text-xs font-semibold text-muted">
                YouTube <ExternalLink className="size-3" />
              </span>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
