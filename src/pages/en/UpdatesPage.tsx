import { Image } from 'antd';
import { CalendarDays } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { EN_UPDATES } from '@/data/taxfree-en-media';
import { formatDate } from '@/lib/format';

export default function UpdatesPage() {
  return (
    <section className="container-page py-12 md:py-16">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold tracking-wider text-sky-700 uppercase dark:bg-sky-500/15 dark:text-sky-300">
        <CalendarDays className="size-3.5" />
        Updates
      </span>
      <h1 className="mt-3 mb-3 text-3xl font-extrabold md:text-4xl">Latest Updates</h1>
      <p className="mb-10 max-w-2xl text-lg text-muted">Keep track of the significant milestones and improvements in the Tax Free Uzbekistan service.</p>

      <div className="grid gap-6 md:grid-cols-3">
        {EN_UPDATES.map((u, i) => (
          <Reveal key={u.title} delay={i * 80} className="card card-hover overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden bg-surface-2 [&_.ant-image]:!size-full [&_img]:!size-full [&_img]:object-cover">
              <Image src={u.image} alt={u.title} />
            </div>
            <div className="p-6">
              <span className="mb-2 inline-flex items-center gap-1.5 text-sm text-muted">
                <CalendarDays className="size-4" />
                {formatDate(u.date)}
              </span>
              <h2 className="mb-2 text-lg font-bold">{u.title}</h2>
              <p className="text-sm text-muted">{u.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
