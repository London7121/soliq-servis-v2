import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { VideoGallery } from '@/components/media/VideoGallery';
import { EN_VIDEOS, type EnVideo } from '@/data/taxfree-en-media';
import { EnPageHeader } from './components/EnSections';

/** Videolar 4 tilda (EN, AR, ZH, RU) — sarlavha sifatida tavsifning birinchi qatori olinadi */
const GALLERY = EN_VIDEOS.map((v) => ({
  ...v,
  title: v.description.trim().split('\n')[0] ?? v.title,
}));

export default function VideosPage() {
  return (
    <>
      <EnPageHeader eyebrow="Media" title="Video gallery" subtitle="Short guides in English, Arabic, Chinese and Russian." />
      <section className="container-page py-12 md:py-16">
        <VideoGallery
          videos={GALLERY}
          renderDescription={(video) => <Description key={video.url} video={EN_VIDEOS.find((v) => v.url === video.url)!} />}
        />
      </section>
    </>
  );
}

function Description({ video }: { video: EnVideo }) {
  const [expanded, setExpanded] = useState(false);
  const body = video.description.trim().split('\n').slice(1).join('\n');
  return (
    <div className="mt-3">
      {/* dir="auto" — arabcha matn o'ngdan chapga yoziladi */}
      <p dir="auto" className={`text-sm leading-relaxed whitespace-pre-line text-ink/80 ${expanded ? '' : 'line-clamp-3'}`}>
        {body}
      </p>
      <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">
        {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
        {expanded ? video.less : video.more}
      </button>
    </div>
  );
}
