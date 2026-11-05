import { Link } from 'react-router';
import { ArrowRight, Settings, Sparkles, Users, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

const STATS = [
  { value: '10+', label: 'Yillik tajriba' },
  { value: '300+', label: 'Yakunlangan loyihalar' },
  { value: '24/7', label: 'Qo‘llab-quvvatlash' },
];

const CARDS: { title: string; description: string; route: string; Icon: LucideIcon }[] = [
  {
    title: 'Bizning xizmatlar',
    description: 'Kon ishlari, loyihalarni tayyorlash, topografik o‘lchash ishlari va boshqa professional xizmatlar',
    route: 'services',
    Icon: Sparkles,
  },
  {
    title: 'Asbob-uskunalar va dasturlar ta’minoti',
    description: 'Zamonaviy marksheyderlik asboblar va professional dasturiy ta’minot yechimlari',
    route: 'equipment',
    Icon: Settings,
  },
  {
    title: 'Mutaxassislar',
    description: 'Malakali mutaxassislar jamoasi bilan tanishing va to‘g‘ridan-to‘g‘ri bog‘laning',
    route: 'specialists',
    Icon: Users,
  },
];

export default function SurveyingPage() {
  return (
    <section
      className="relative isolate overflow-hidden bg-cover bg-center text-white"
      style={{ backgroundImage: 'url("/assets/images/marksheydr2/background.png")' }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/85 via-slate-950/70 to-brand-950/90" />
      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-3xl animate-fade-up text-center">
          <h1 className="mb-5 text-4xl leading-tight font-extrabold md:text-6xl">
            Professional{' '}
            <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Marksheyderlik xizmati</span>
          </h1>
          <p className="text-lg text-white/80">
            Har metrda yuqori aniqlik, har loyihada mukammal natija — kon sanoati uchun zamonaviy marksheyderlik xizmatlari
          </p>
        </div>

        <div className="mx-auto my-12 grid max-w-2xl grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/5 py-5 backdrop-blur">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-extrabold">{s.value}</div>
              <div className="text-xs text-white/70 md:text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {CARDS.map(({ title, description, route, Icon }, i) => (
            <Reveal key={route} delay={i * 80}>
              <Link
                to={`/services/surveying/${route}`}
                className="group block h-full rounded-[var(--radius-card)] border border-white/15 bg-white/10 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/15"
              >
                <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg">
                  <Icon className="size-7" />
                </span>
                <h2 className="mb-2 text-xl font-bold">{title}</h2>
                <p className="mb-5 text-white/75">{description}</p>
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                  Batafsil
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
