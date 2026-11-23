import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DocumentCards, Section } from '@/components/landing/Blocks';
import { Reveal } from '@/components/ui/Reveal';
import { AppVideo } from '@/components/media/AppVideo';
import { Girih, OrnamentRule } from '@/components/ui/Ornament';

const HERO = {
  title: 'Tax Free — a pleasant bonus for your journey!',
  intro:
    'Travelers around the world know that when shopping abroad, it is possible to get a refund of part of the tax paid. This system is called Tax Free. Although it works differently in different countries, its goal is the same — to reduce tourists’ expenses and encourage more shopping.',
  video: 'https://cdn.soliqservis.uz/service/videos/61ac00b9-e175-4658-b03d-2856057dcf2b.mp4',
  site: 'https://taxfree.soliq.uz/',
};

const SECTIONS: { title: string; paragraphs?: string[]; bullets?: string[]; steps?: string[] }[] = [
  {
    title: 'What is Tax Free?',
    paragraphs: ['Tax Free is a system that allows foreign tourists to receive a refund of value-added tax (VAT) on goods purchased abroad.'],
  },
  {
    title: 'Why is it popular among tourists?',
    bullets: ['Lower shopping costs.', 'A pleasant feeling of getting money back.', 'Affordable prices for branded products.'],
  },
  {
    title: 'How does Tax Free work?',
    steps: ['Purchase goods in a VAT-registered store.', 'Receive a receipt with a QR code.', 'Register at the airport before departure.'],
  },
  {
    title: 'Who can use Tax Free?',
    bullets: ['Foreign tourists.', 'Goods must not be used in the country of purchase.', 'Purchase amount must exceed the minimum threshold.'],
  },
  {
    title: 'Why do countries implement Tax Free?',
    bullets: ['Tourists spend more money.', 'Tourism attractiveness increases.'],
  },
  {
    title: 'Tax Free — a great opportunity for tourists',
    paragraphs: ['Always ask for a QR-coded receipt and register for Tax Free when shopping abroad.'],
  },
];

const MAIN_VIDEO = 'https://cdn.soliqservis.uz/service/videos/453d0516-b324-4596-a5f4-45d597a3d508.mp4';

const DOCS = [
  { title: 'VAT refund procedure', link: '/assets/pdf/qqs.pdf' },
  { title: 'Tax Free in the mobile application', link: '/assets/pdf/taxfree_ilova.pdf' },
  { title: 'Decision on Tax Free', link: '/assets/pdf/taxfree_qaror.pdf' },
];

export default function TaxFreeInfoPage() {
  return (
    <>
      {/* ── Video fonli hero ── */}
      <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden text-white">
        <video src={HERO.video} autoPlay muted loop playsInline className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/95 via-brand-950/70 to-brand-950/10" />
        <Girih className="-z-10 text-white/[0.06]" fade="left" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-transparent" />
        <div className="container-page py-20">
          <div className="max-w-2xl animate-fade-up">
            <h1 className="mb-5 text-4xl leading-[1.1] font-semibold md:text-[3.4rem]">{HERO.title}</h1>
            <OrnamentRule className="mb-6" />
            <p className="mb-8 text-lg leading-relaxed text-white/85">{HERO.intro}</p>
            <a
              href={HERO.site}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-brand-800 transition hover:bg-brand-50"
            >
              Details
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((sec, i) => (
            <Reveal key={sec.title} delay={i * 60} className="card card-hover p-6">
              <h2 className="mb-3 text-lg font-semibold">{sec.title}</h2>
              {sec.paragraphs?.map((p) => (
                <p key={p} className="leading-relaxed text-ink/80">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-ink/85">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-firuza-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {sec.steps && (
                <ol className="space-y-2.5">
                  {sec.steps.map((s, n) => (
                    <li key={s} className="flex gap-3 text-ink/85">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{n + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              )}
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-5xl">
          <AppVideo src={MAIN_VIDEO} title="Tax Free" />
        </div>
      </Section>

      <Section
        title="Additional information"
        subtitle="The documents below provide detailed information about the Tax Free system, applicable procedures, and requirements for tourists."
      >
        <DocumentCards docs={DOCS} />
      </Section>
    </>
  );
}
