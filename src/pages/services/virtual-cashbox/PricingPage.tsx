import { CalendarClock, Cpu, Gift, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { VK_PRICING } from '@/data/virtual-cashbox';
import { VkSubPage } from './VkSubPage';

const STYLE: Record<(typeof VK_PRICING)[number]['type'], { Icon: LucideIcon; tint: string }> = {
  trial: { Icon: Gift, tint: 'bg-firuza-600 text-white' },
  subscription: { Icon: CalendarClock, tint: 'bg-brand-900 text-tilla-200' },
  module: { Icon: Cpu, tint: 'bg-tilla-300 text-brand-950' },
};

export default function PricingPage() {
  return (
    <VkSubPage prefix="To‘lovlar va" accent="bepul foydalanish" subtitle="Moslashuvchan tarif va 1 oylik bepul sinov imkoniyati">
      <div className="grid gap-6 md:grid-cols-3">
        {VK_PRICING.map((card, i) => {
          const { Icon, tint } = STYLE[card.type];
          return (
            <Reveal key={card.type} delay={i * 80} className="card card-hover relative overflow-hidden p-7 text-center">
              <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-tilla-400" />
              <span className={`mx-auto mb-5 grid size-16 rotate-45 place-items-center rounded-lg ${tint}`}>
                <Icon className="size-7 -rotate-45" />
              </span>
              <h3 className="mb-3 font-display text-lg font-semibold">{card.title}</h3>
              <p className="mb-3 font-display text-3xl font-semibold text-brand-700 dark:text-brand-300">{card.price}</p>
              <p className="text-muted">{card.description}</p>
            </Reveal>
          );
        })}
      </div>
    </VkSubPage>
  );
}
