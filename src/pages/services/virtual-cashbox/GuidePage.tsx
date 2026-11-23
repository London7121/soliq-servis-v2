import { Download, FileText, Video } from 'lucide-react';
import { AppVideo } from '@/components/media/AppVideo';
import { VK_GUIDES } from '@/data/virtual-cashbox';
import { VkSubPage } from './VkSubPage';
import { Girih } from '@/components/ui/Ornament';

export default function GuidePage() {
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
            className="relative my-5 grid aspect-video place-items-center overflow-hidden rounded-xl bg-tilla-50 p-6 text-center transition hover:bg-tilla-100 dark:bg-tilla-500/10"
          >
            <Girih className="text-tilla-500/[0.15]" fade="radial" size={56} />
            <span className="relative">
              <FileText className="mx-auto mb-3 size-16 text-tilla-500" />
              <span className="font-bold">{pdf.title}</span>
            </span>
          </a>
          <p className="mb-5 flex-1 text-muted">{pdf.description}</p>
          <DownloadButton href={pdf.url} text="PDF yuklab olish" />
        </article>

        {/* Video */}
        <article className="card flex flex-col p-6">
          <Badge Icon={Video} text="Video qo‘llanma" />
          <div className="my-5">
            <AppVideo src={video.url} poster={video.poster} title={video.title} />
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
