import { Link } from 'react-router';
import { ArrowRight, Award, BookOpen, DollarSign, Download, LayoutGrid, Phone, Store, type LucideIcon } from 'lucide-react';
import { TelegramIcon } from '@/components/ui/SocialLinks';
import { Reveal } from '@/components/ui/Reveal';
import { VK_CONTACT, VK_FEATURES, VK_HERO, type VkFeatureIcon } from '@/data/virtual-cashbox';
import { Eyebrow, Girih, PatternPanel } from '@/components/ui/Ornament';
import { SectionTitle } from '@/components/ui/PageHero';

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
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <Girih className="text-white/[0.06]" fade="right" />
        <div className="pointer-events-none absolute -right-20 -bottom-40 size-[28rem] rounded-full bg-firuza-500/20 blur-3xl" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-transparent" />
        <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div className="animate-fade-up">
            <Eyebrow tone="light" className="mb-5">
              Pos Virtual Kassa
            </Eyebrow>
            <h1 className="mb-5 text-4xl leading-[1.08] font-semibold md:text-6xl">
              {VK_HERO.titleTop}{' '}
              <span className="block text-tilla-300 italic">
                {VK_HERO.titleAccent}
              </span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-white/80">
              {VK_HERO.descriptionLine1}
              <br />
              {VK_HERO.descriptionLine2}
            </p>
            <div className="grid max-w-lg grid-cols-3 divide-x divide-white/15 rounded-xl border border-white/12 bg-white/[0.04] py-4 backdrop-blur">
              {VK_HERO.stats.map((stat) => (
                <div key={stat.label} className="px-4 text-center">
                  <div className="font-display text-2xl font-semibold text-tilla-200 md:text-3xl">{stat.value}</div>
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
        <SectionTitle title="Imkoniyatlar" subtitle="Pos Virtual Kassa tizimi sizning biznesingiz uchun barcha zarur vositalarni taqdim etadi" />
        <div className="grid overflow-hidden rounded-xl border-t border-l border-line bg-surface sm:grid-cols-2 lg:grid-cols-3">
          {VK_FEATURES.map((card, i) => {
            const Icon = ICONS[card.icon];
            return (
              <Reveal key={card.route} delay={i * 60} className="border-r border-b border-line">
                <Link
                  to={`/services/virtual-cashbox/${card.route}`}
                  className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-brand-900 dark:hover:bg-brand-800"
                >
                  <Girih className="text-white/[0.09] opacity-0 transition duration-500 group-hover:opacity-100" fade="radial" size={64} />
                  <span className="relative mb-6 flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-lg bg-brand-900 text-tilla-200 transition group-hover:bg-white/10 dark:bg-brand-700">
                      <Icon className="size-7" />
                    </span>
                    <span className="font-display text-2xl text-tilla-400">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <h3 className="relative mb-2 font-display text-xl font-semibold transition group-hover:text-white">{card.title}</h3>
                  <p className="relative mb-6 flex-1 text-muted transition group-hover:text-white/70">{card.description}</p>
                  <span className="relative inline-flex items-center gap-1.5 font-semibold text-brand-700 transition group-hover:text-tilla-200 dark:text-brand-300">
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
        <PatternPanel tone="brand" accent="top" fade="radial" className="rounded-xl px-6 py-14 text-center md:px-12">
          <h2 className="relative mb-3 text-3xl font-semibold md:text-4xl">{VK_CONTACT.title}</h2>
          <p className="relative mx-auto mb-8 max-w-xl text-white/85">{VK_CONTACT.subtitle}</p>
          <div className="relative flex flex-wrap justify-center gap-3">
            <a href={VK_CONTACT.phone.href} className="inline-flex items-center gap-2 rounded-lg bg-tilla-300 px-6 py-3 font-semibold text-brand-950 transition hover:bg-tilla-200">
              <Phone className="size-5" />
              {VK_CONTACT.phone.text}
            </a>
            <a
              href={VK_CONTACT.telegram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 font-semibold transition hover:border-tilla-300 hover:text-tilla-200"
            >
              <TelegramIcon className="size-5" />
              {VK_CONTACT.telegram.text}
            </a>
          </div>
        </PatternPanel>
      </section>
    </>
  );
}
