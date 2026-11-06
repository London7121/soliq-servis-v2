import { useEffect, useRef, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import { ExternalLink, Play } from 'lucide-react';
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
 * Zamonaviy video galereya: chapda katta player (Video.js), o'ngda pleylist.
 * Tanlangan video URL'da saqlanadi (?v=2) — havolani ulashish mumkin.
 * YouTube videolari YouTube'da ochiladi.
 */
export function VideoGallery({ videos, renderDescription }: { videos: GalleryVideo[]; renderDescription?: (video: GalleryVideo) => ReactNode }) {
  const [params, setParams] = useSearchParams();
  const playable = videos.filter((v) => v.type === 'mp4');
  const index = Math.min(Math.max(0, Number(params.get('v')) || 0), Math.max(0, playable.length - 1));
  const current = playable[index];
  const activeRef = useRef<HTMLButtonElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const youtube = videos.filter((v) => v.type === 'youtube');

  // Pleylistda tanlangan video ko'rinib tursin
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [index]);

  const select = (i: number) => {
    setParams(i ? { v: String(i) } : {}, { replace: true, preventScrollReset: true });
    // Mobil'da player ekrandan tashqarida qolmasin
    if (window.innerWidth < 1024) playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!current) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      {/* Asosiy player */}
      <div ref={playerRef} className="min-w-0 scroll-mt-[calc(var(--header-h)+16px)]">
        <AppVideo key={current.url} src={current.url} poster={current.poster} title={current.title} />
        <div className="mt-5">
          <p className="mb-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
            {index + 1} / {playable.length}
          </p>
          <h2 className="text-xl leading-snug font-extrabold md:text-2xl">{current.title}</h2>
          {renderDescription ? renderDescription(current) : current.description && <p className="mt-3 leading-relaxed text-muted">{current.description}</p>}
        </div>
      </div>

      {/* Pleylist */}
      <aside className="card flex max-h-[calc(100vh-var(--header-h)-48px)] flex-col overflow-hidden lg:sticky lg:top-[calc(var(--header-h)+24px)]">
        <p className="border-b border-line px-4 py-3 text-sm font-bold">
          Pleylist <span className="font-medium text-muted">· {playable.length}</span>
        </p>
        <div className="flex-1 space-y-1 overflow-y-auto p-2">
          {playable.map((video, i) => {
            const active = i === index;
            return (
              <button
                key={video.url}
                ref={active ? activeRef : undefined}
                type="button"
                onClick={() => select(i)}
                className={`group flex w-full gap-3 rounded-xl p-2 text-left transition ${active ? 'bg-brand-50 dark:bg-brand-500/10' : 'hover:bg-surface-2'}`}
              >
                <span className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-brand-900 to-brand-700">
                  {video.poster ? (
                    <img src={video.poster} alt="" loading="lazy" className="size-full object-cover" />
                  ) : (
                    // Kadrdan eskiz: brauzer faqat boshlang'ich metadata va 1-soniyani yuklaydi
                    <video src={`${video.url}#t=1`} preload="metadata" muted playsInline className="size-full object-cover" />
                  )}
                  <span className={`absolute inset-0 grid place-items-center transition ${active ? 'bg-brand-900/40' : 'bg-black/0 group-hover:bg-black/25'}`}>
                    {active ? (
                      <span className="flex items-end gap-0.5" aria-label="Ijro etilmoqda">
                        {[0, 150, 300].map((d) => (
                          <span key={d} className="w-1 animate-pulse rounded-full bg-white" style={{ height: 10 + (d / 50), animationDelay: `${d}ms` }} />
                        ))}
                      </span>
                    ) : (
                      <Play className="size-6 fill-white text-white opacity-0 drop-shadow transition group-hover:opacity-100" />
                    )}
                  </span>
                </span>
                <span className={`line-clamp-3 text-sm leading-snug ${active ? 'font-bold text-brand-800 dark:text-brand-200' : 'font-medium text-ink/85'}`}>
                  {video.title}
                </span>
              </button>
            );
          })}

          {youtube.map((video) => (
            <a key={video.url} href={video.url} target="_blank" rel="noopener noreferrer" className="group flex gap-3 rounded-xl p-2 transition hover:bg-surface-2">
              <span className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-lg bg-black">
                <img src={youtubeThumb(video.url)} alt="" loading="lazy" className="size-full object-cover opacity-90" />
                <YoutubeIcon className="absolute inset-0 m-auto size-9 text-red-600" />
              </span>
              <span className="text-sm leading-snug font-medium text-ink/85">
                {video.title}
                <span className="mt-1 flex items-center gap-1 text-xs text-muted">
                  YouTube <ExternalLink className="size-3" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </aside>
    </div>
  );
}
