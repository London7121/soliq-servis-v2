import { Link } from 'react-router';
import { ArrowRight, Award, BookOpen, DollarSign, Download, LayoutGrid, Phone, Store, type LucideIcon } from 'lucide-react';
import { TelegramIcon } from '@/components/ui/SocialLinks';
import { Reveal } from '@/components/ui/Reveal';
import { VK_CONTACT, VK_FEATURES, VK_HERO, type VkFeatureIcon } from '@/data/virtual-cashbox';

const ICONS: Record<VkFeatureIcon, LucideIcon> = {
  store: Store,
  download: Download,
  book: BookOpen,
  grid: LayoutGrid,
  dollar: DollarSign,
  badge: Award,
};

export default function VirtualCashboxPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f0c29] via-brand-950 to-brand-800 text-white">
        <div className="pointer-events-none absolute -top-40 -left-40 size-[32rem] rounded-full bg-violet-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-40 size-[28rem] rounded-full bg-sky-400/20 blur-3xl" />
        <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div className="animate-fade-up">
            <h1 className="mb-5 text-4xl leading-tight font-extrabold md:text-6xl">
              {VK_HERO.titleTop}{' '}
              <span className="block bg-gradient-to-r from-sky-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                {VK_HERO.titleAccent}
              </span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-white/80">
              {VK_HERO.descriptionLine1}
              <br />
              {VK_HERO.descriptionLine2}
            </p>
            <div className="grid max-w-lg grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/5 py-4 backdrop-blur">
              {VK_HERO.stats.map((stat) => (
                <div key={stat.label} className="px-4 text-center">
                  <div className="font-display text-2xl font-extrabold md:text-3xl">{stat.value}</div>
                  <div className="text-xs text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <img src={VK_HERO.image} alt="POS Virtual Kassa terminali" className="mx-auto w-full max-w-xl animate-float drop-shadow-2xl" />
        </div>
      </section>

      {/* ── Imkoniyatlar ── */}
      <section className="container-page mt-16">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-extrabold">Imkoniyatlar</h2>
          <p className="mt-2 text-muted">Pos Virtual Kassa tizimi sizning biznesingiz uchun barcha zarur vositalarni taqdim etadi</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VK_FEATURES.map((card, i) => {
            const Icon = ICONS[card.icon];
            return (
              <Reveal key={card.route} delay={i * 60}>
                <Link
                  to={`/services/virtual-cashbox/${card.route}`}
                  className="card group relative block h-full overflow-hidden border-t-4 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
                  style={{ borderTopColor: card.color }}
                >
                  <span
                    className="absolute -top-10 -right-10 size-32 rounded-full opacity-15 transition group-hover:scale-125"
                    style={{ background: card.color }}
                  />
                  <span className="mb-5 grid size-14 place-items-center rounded-2xl text-white shadow-lg" style={{ background: card.color }}>
                    <Icon className="size-7" />
                  </span>
                  <h3 className="mb-2 text-xl font-bold">{card.title}</h3>
                  <p className="mb-5 text-muted">{card.description}</p>
                  <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: card.color }}>
                    Batafsil
                    <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Bog'lanish ── */}
      <section className="container-page mt-16">
        <div className="relative overflow-hidden rounded-[calc(var(--radius-card)+8px)] bg-gradient-to-r from-brand-700 via-violet-700 to-fuchsia-700 px-6 py-12 text-center text-white md:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(255,255,255,0.18),transparent_50%)]" />
          <h2 className="relative mb-3 text-3xl font-extrabold">{VK_CONTACT.title}</h2>
          <p className="relative mx-auto mb-8 max-w-xl text-white/85">{VK_CONTACT.subtitle}</p>
          <div className="relative flex flex-wrap justify-center gap-3">
            <a href={VK_CONTACT.phone.href} className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-brand-800 transition hover:bg-brand-50">
              <Phone className="size-5" />
              {VK_CONTACT.phone.text}
            </a>
            <a
              href={VK_CONTACT.telegram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-bold backdrop-blur transition hover:bg-white/20"
            >
              <TelegramIcon className="size-5" />
              {VK_CONTACT.telegram.text}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
