import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { VK_BUSINESSES } from '@/data/virtual-cashbox';
import { VkSubPage } from './VkSubPage';

export default function BusinessPage() {
  return (
    <VkSubPage prefix="Biz quyidagi bizneslar uchun" accent="mos kelamiz">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VK_BUSINESSES.map((card, i) => (
          <Reveal key={card.title} delay={i * 60} className="card card-hover overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden bg-surface-2">
              <img src={card.image} alt={card.title} loading="lazy" className="size-full object-cover transition duration-500 hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="mb-1.5 text-xl font-bold">{card.title}</h3>
              <p className="mb-4 text-muted">{card.description}</p>
              <ul className="space-y-1.5">
                {card.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </VkSubPage>
  );
}
