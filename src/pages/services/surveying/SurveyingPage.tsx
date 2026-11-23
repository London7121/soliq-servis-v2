import { Link } from 'react-router';
import { ArrowRight, Settings, Sparkles, Users, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { Girih, OrnamentRule } from '@/components/ui/Ornament';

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
      style={{ backgroundImage: 'url("/assets/images/marksheydr2/background.jpg")' }}
    >
      <div className="absolute inset-0 -z-10 bg-brand-950/85" />
      <Girih className="-z-10 text-white/[0.06]" fade="radial" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-tilla-300 to-transparent" />
      <div className="container-page py-16 md:py-24">
        <div className="mx-auto max-w-3xl animate-fade-up text-center">
          <h1 className="mb-5 text-4xl leading-[1.08] font-semibold md:text-6xl">
            Professional{' '}
            <span className="block text-tilla-300 italic">Marksheyderlik xizmati</span>
          </h1>
          <OrnamentRule align="center" className="mb-6" />
          <p className="text-lg text-white/80">
            Har metrda yuqori aniqlik, har loyihada mukammal natija — kon sanoati uchun zamonaviy marksheyderlik xizmatlari
          </p>
        </div>

        <div className="mx-auto my-12 grid max-w-2xl grid-cols-3 divide-x divide-white/15 rounded-xl border border-white/12 bg-white/[0.04] py-5 backdrop-blur">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-semibold text-tilla-200">{s.value}</div>
              <div className="text-xs text-white/70 md:text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {CARDS.map(({ title, description, route, Icon }, i) => (
            <Reveal key={route} delay={i * 80}>
              <Link
                to={`/services/surveying/${route}`}
                className="group relative block h-full overflow-hidden rounded-xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md transition hover:border-tilla-300/60 hover:bg-white/10"
              >
                <span className="mb-5 grid size-14 place-items-center rounded-lg bg-tilla-300 text-brand-950">
                  <Icon className="size-7" />
                </span>
                <h2 className="mb-2 font-display text-xl font-semibold">{title}</h2>
                <p className="mb-5 text-white/75">{description}</p>
                <span className="inline-flex items-center gap-1.5 font-semibold text-tilla-300">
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
