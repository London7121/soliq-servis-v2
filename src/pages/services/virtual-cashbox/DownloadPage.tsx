import { Download, MonitorDown } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { VK_DOWNLOADS } from '@/data/virtual-cashbox';
import { VkSubPage } from './VkSubPage';

export default function DownloadPage() {
  return (
    <VkSubPage prefix="Pos Virtual Kassa dasturini" accent="yuklab olish" subtitle="Kompyuteringizga mos versiyani tanlang">
      <div className="space-y-4">
        {VK_DOWNLOADS.map((item, i) => {
          const fileName = decodeURIComponent(item.url.split('/').pop() ?? '');
          return (
            <Reveal key={item.url} delay={i * 60} className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
              <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-firuza-50 text-firuza-600 dark:bg-firuza-500/10">
                <MonitorDown className="size-7" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-muted">{item.subtitle}</p>
                <a href={item.url} download className="mt-1 block truncate font-mono text-sm text-brand-600 hover:underline dark:text-brand-400">
                  {fileName}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-muted">{item.fileSize}</span>
                <a
                  href={item.url}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700"
                >
                  <Download className="size-4" />
                  Yuklab olish
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </VkSubPage>
  );
}
