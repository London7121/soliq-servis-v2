import { Image } from 'antd';
import { CalendarDays } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { EN_UPDATES } from '@/data/taxfree-en-media';
import { formatDate } from '@/lib/format';
import { EnPageHeader } from './components/EnSections';

export default function UpdatesPage() {
  return (
    <>
      <EnPageHeader
        eyebrow="Updates"
        title="Latest updates"
        subtitle="Keep track of the significant milestones and improvements in the Tax Free Uzbekistan service."
      />
      <section className="container-page py-12 md:py-16">

        <div className="grid gap-6 md:grid-cols-3">
          {EN_UPDATES.map((u, i) => (
            <Reveal key={u.title} delay={i * 80} className="card card-hover overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-surface-2 [&_.ant-image]:!size-full [&_img]:!size-full [&_img]:object-cover">
                <Image src={u.image} alt={u.title} />
              </div>
              <div className="p-6">
                <span className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-tilla-700 dark:text-tilla-300">
                  <CalendarDays className="size-4" />
                  {formatDate(u.date)}
                </span>
                <h2 className="mb-2 font-display text-lg font-semibold">{u.title}</h2>
                <p className="text-sm text-muted">{u.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
