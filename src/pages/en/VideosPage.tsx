import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { EN_VIDEOS, type EnVideo } from '@/data/taxfree-en-media';

export default function VideosPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <h1 className="mb-10 text-3xl font-extrabold md:text-4xl">Video gallery</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {EN_VIDEOS.map((video, i) => (
          <Reveal key={video.id} delay={i * 70}>
            <VideoCard video={video} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function VideoCard({ video }: { video: EnVideo }) {
  const [expanded, setExpanded] = useState(false);
  const text = video.description.trim();

  return (
    <article className="card h-full overflow-hidden">
      <video src={video.url} controls preload="metadata" playsInline className="aspect-video w-full bg-black" />
      <div className="p-5">
        {/* dir="auto" — arabcha tavsif o'ngdan chapga yoziladi */}
        <p dir="auto" className={`leading-relaxed whitespace-pre-line text-ink/85 ${expanded ? '' : 'line-clamp-4'}`}>
          {text}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-600 hover:underline"
        >
          {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          {expanded ? video.less : video.more}
        </button>
      </div>
    </article>
  );
}
