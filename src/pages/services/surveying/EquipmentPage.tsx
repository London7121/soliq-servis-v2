import { SubPage } from '@/components/landing/SubPage';
import { Reveal } from '@/components/ui/Reveal';
import { SURVEYING_EQUIPMENT } from '@/data/surveying';

export default function EquipmentPage() {
  return (
    <SubPage backTo="/services/surveying" prefix="Asbob-uskunalar va" accent="dasturlar" subtitle="Zamonaviy asbob-uskunalar va dasturiy ta’minoti">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SURVEYING_EQUIPMENT.map((item, i) => (
          <Reveal key={item.title} delay={i * 60} className="card card-hover overflow-hidden">
            <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-slate-50 to-slate-100 p-6 dark:from-white/5 dark:to-white/0">
              <img src={item.image} alt={item.title} loading="lazy" className="max-h-full object-contain transition duration-500 hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SubPage>
  );
}
