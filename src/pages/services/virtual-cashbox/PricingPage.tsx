import { CalendarClock, Cpu, Gift, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { VK_PRICING } from '@/data/virtual-cashbox';
import { VkSubPage } from './VkSubPage';

const STYLE: Record<(typeof VK_PRICING)[number]['type'], { Icon: LucideIcon; tint: string }> = {
  trial: { Icon: Gift, tint: 'from-emerald-400 to-emerald-600' },
  subscription: { Icon: CalendarClock, tint: 'from-brand-500 to-brand-700' },
  module: { Icon: Cpu, tint: 'from-violet-500 to-fuchsia-600' },
};

export default function PricingPage() {
  return (
    <VkSubPage prefix="To‘lovlar va" accent="bepul foydalanish" subtitle="Moslashuvchan tarif va 1 oylik bepul sinov imkoniyati">
      <div className="grid gap-6 md:grid-cols-3">
        {VK_PRICING.map((card, i) => {
          const { Icon, tint } = STYLE[card.type];
          return (
            <Reveal key={card.type} delay={i * 80} className="card card-hover p-7 text-center">
              <span className={`mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${tint}`}>
                <Icon className="size-8" />
              </span>
              <h3 className="mb-3 text-lg font-bold">{card.title}</h3>
              <p className="mb-3 font-display text-3xl font-extrabold text-brand-700 dark:text-brand-300">{card.price}</p>
              <p className="text-muted">{card.description}</p>
            </Reveal>
          );
        })}
      </div>
    </VkSubPage>
  );
}
