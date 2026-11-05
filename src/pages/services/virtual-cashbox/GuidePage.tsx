import { useState } from 'react';
import { Download, FileText, Play, Video } from 'lucide-react';
import { VK_GUIDES } from '@/data/virtual-cashbox';
import { VkSubPage } from './VkSubPage';

export default function GuidePage() {
  const [playing, setPlaying] = useState(false);
  const { pdf, video } = VK_GUIDES;

  return (
    <VkSubPage
      prefix="POS Virtual kassadan foydalanish"
      accent="yo‘riqnoma"
      subtitle="Quyida Pos Virtual Kassa dasturini o‘rnatish bo‘yicha batafsil video qo‘llanma va PDF hujjatini topishingiz mumkin. O‘zingizga qulay formatni tanlang va boshlang."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* PDF */}
        <article className="card flex flex-col p-6">
          <Badge Icon={FileText} text="PDF qo‘llanma" />
          <a
            href={pdf.url}
            target="_blank"
            rel="noopener noreferrer"
            className="my-5 grid aspect-video place-items-center rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 p-6 text-center transition hover:shadow-inner dark:from-rose-500/10 dark:to-orange-500/5"
          >
            <span>
              <FileText className="mx-auto mb-3 size-16 text-rose-500" />
              <span className="font-bold">{pdf.title}</span>
            </span>
          </a>
          <p className="mb-5 flex-1 text-muted">{pdf.description}</p>
          <DownloadButton href={pdf.url} text="PDF yuklab olish" />
        </article>

        {/* Video */}
        <article className="card flex flex-col p-6">
          <Badge Icon={Video} text="Video qo‘llanma" />
          <div className="relative my-5 aspect-video overflow-hidden rounded-2xl bg-black">
            {playing ? (
              <video src={video.url} controls autoPlay playsInline className="size-full" />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group size-full" aria-label="Play video">
                <img src={video.poster} alt={video.title} className="size-full object-cover opacity-80" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-16 place-items-center rounded-full bg-white/90 text-brand-700 shadow-xl transition group-hover:scale-110">
                    <Play className="ml-1 size-7 fill-current" />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-left font-semibold text-white">
                  {video.title}
                </span>
              </button>
            )}
          </div>
          <p className="mb-5 flex-1 text-muted">{video.description}</p>
          <DownloadButton href={video.url} text="Videoni yuklab olish" download={video.title} />
        </article>
      </div>
    </VkSubPage>
  );
}

function Badge({ Icon, text }: { Icon: typeof FileText; text: string }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
      <Icon className="size-4" />
      {text}
    </span>
  );
}

function DownloadButton({ href, text, download }: { href: string; text: string; download?: string }) {
  return (
    <a
      href={href}
      download={download ?? ''}
      className="inline-flex w-fit items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700"
    >
      <Download className="size-4" />
      {text}
    </a>
  );
}
