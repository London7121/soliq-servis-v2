import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';
import { Play } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { YoutubeIcon } from '@/components/ui/SocialLinks';
import { VIDEOS, type VideoItem } from '@/data/videos';

const youtubeThumb = (url: string) => `https://img.youtube.com/vi/${new URL(url).searchParams.get('v')}/hqdefault.jpg`;

export default function VideoPage() {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState<VideoItem | null>(null);

  return (
    <>
      <PageHero title={t('VIDEO.TITLE')} breadcrumbs={[{ label: t('VIDEO.TITLE') }]} />

      <section className="container-page mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEOS.map((video, i) => (
          <Reveal key={video.url} delay={Math.min(i, 6) * 50} className="card card-hover group overflow-hidden">
            {video.type === 'mp4' ? (
              // Video faqat bosilganda yuklanadi — sahifa tez ochiladi
              <button type="button" onClick={() => setPlaying(video)} className="relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-brand-900 to-brand-700">
                <video src={`${video.url}#t=1`} preload="metadata" muted playsInline className="size-full object-cover opacity-90" />
                <PlayBadge />
              </button>
            ) : (
              <a href={video.url} target="_blank" rel="noopener noreferrer" className="relative block aspect-video overflow-hidden bg-black">
                <img src={youtubeThumb(video.url)} alt="" loading="lazy" className="size-full object-cover" />
                <span className="absolute inset-0 grid place-items-center">
                  <YoutubeIcon className="size-16 text-red-600 drop-shadow-lg transition group-hover:scale-110" />
                </span>
              </a>
            )}
            <div className="p-5">
              <h3 className="leading-snug font-bold">{video.title}</h3>
              {video.description && <p className="mt-2 line-clamp-3 text-sm text-muted">{video.description}</p>}
            </div>
          </Reveal>
        ))}
      </section>

      <Modal open={!!playing} onCancel={() => setPlaying(null)} footer={null} width={1000} centered destroyOnHidden title={playing?.title}>
        {playing && <video src={playing.url} controls autoPlay playsInline className="aspect-video w-full rounded-xl bg-black" />}
      </Modal>
    </>
  );
}

function PlayBadge() {
  return (
    <span className="absolute inset-0 grid place-items-center bg-black/20 transition group-hover:bg-black/35">
      <span className="grid size-16 place-items-center rounded-full bg-white/95 text-brand-700 shadow-xl transition group-hover:scale-110">
        <Play className="ml-1 size-7 fill-current" />
      </span>
    </span>
  );
}
