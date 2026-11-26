import { useTranslation } from 'react-i18next';
import { Clapperboard, Film } from 'lucide-react';
import { YoutubeIcon } from '@/components/ui/SocialLinks';
import { PageHero } from '@/components/ui/PageHero';
import { Girih } from '@/components/ui/Ornament';
import { VideoGallery } from '@/components/media/VideoGallery';
import { VIDEOS } from '@/data/videos';

/**
 * Video galereya — "kinozal": sarlavhadan keyin ham to'q fon davom etadi, chetlarida plyonka teshiklari,
 * kartochkalar shisha; ijro etilayotgan video atrofida yumshoq nur (ambilight).
 */
export default function VideoPage() {
  const { t } = useTranslation();
  const youtube = VIDEOS.filter((v) => v.type === 'youtube').length;

  return (
    <>
      <PageHero
        title={t('VIDEO.TITLE')}
        subtitle={t('VIDEO.SUBTITLE')}
        eyebrow={t('VIDEO.EYEBROW')}
        icon={Clapperboard}
        breadcrumbs={[{ label: t('VIDEO.TITLE') }]}
        footer={
          <div className="flex flex-wrap gap-3">
            <span className="glass inline-flex items-center gap-3 rounded-xl px-4 py-3">
              <Film className="size-5 text-tilla-300" />
              <span className="font-display text-2xl leading-none font-semibold tabular-nums">{VIDEOS.length}</span>
              <span className="text-sm text-white/70">{t('VIDEO.COUNT')}</span>
            </span>
            {youtube > 0 && (
              <span className="glass inline-flex items-center gap-3 rounded-xl px-4 py-3">
                <YoutubeIcon className="size-5 text-tilla-300" />
                <span className="font-display text-2xl leading-none font-semibold tabular-nums">{youtube}</span>
                <span className="text-sm text-white/70">YouTube</span>
              </span>
            )}
          </div>
        }
      />

      <section className="cinema relative -mb-px overflow-hidden bg-brand-950 pt-14 pb-20 text-white">
        <Girih className="text-white/[0.035]" fade="bottom" size={80} />
        <span aria-hidden className="absolute top-20 left-1/4 size-[36rem] rounded-full bg-brand-600/20 blur-[120px]" />
        <span aria-hidden className="absolute right-0 bottom-0 size-[28rem] rounded-full bg-tilla-400/10 blur-[110px]" />
        <span aria-hidden className="cinema__strip absolute inset-y-0 left-0 hidden w-7 md:block" />
        <span aria-hidden className="cinema__strip absolute inset-y-0 right-0 hidden w-7 md:block" />
        <div className="container-page relative">
          <VideoGallery videos={VIDEOS} tone="dark" />
        </div>
      </section>
    </>
  );
}
