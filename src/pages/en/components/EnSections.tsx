import { useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { Modal } from 'antd';
import { ArrowRight, ArrowUpRight, CheckCircle2, QrCode } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, Girih, OrnamentRule } from '@/components/ui/Ornament';
import { EN_ADVANTAGES, EN_DETAILED_STEPS, EN_NOTES, EN_PROCESS, STORE_LINKS, storeLinkForDevice } from '@/data/taxfree-en';

/** /en ichki sahifalarining sarlavha bloki (asosiy saytdagi PageHero'ning inglizcha, breadcrumb'siz varianti) */
export function EnPageHeader({ eyebrow, title, subtitle }: { eyebrow?: ReactNode; title: ReactNode; subtitle?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <Girih className="text-brand-900/[0.07] dark:text-white/[0.05]" fade="right" />
      <div aria-hidden className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-tilla-300 via-tilla-400 to-transparent" />
      <div className="container-page relative py-12 md:py-16">
        <div className="max-w-3xl animate-fade-up">
          {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
          <h1 className="text-[2rem] leading-[1.15] font-semibold text-balance md:text-[2.75rem]">{title}</h1>
          <OrnamentRule className="mt-5" />
          {subtitle && <p className="mt-5 text-lg leading-relaxed text-muted">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}

/** /en bo'lim sarlavhasi */
function EnSectionTitle({ title, subtitle, center = false }: { title: ReactNode; subtitle?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className="text-[1.75rem] leading-tight font-semibold md:text-[2.25rem]">{title}</h2>
      <OrnamentRule align={center ? 'center' : 'start'} className="mt-4" />
      {subtitle && <p className="mt-4 text-muted">{subtitle}</p>}
    </div>
  );
}

export function EnHero() {
  const [qrOpen, setQrOpen] = useState(false);
  const storeLink = storeLinkForDevice();

  return (
    <section className="relative overflow-hidden bg-brand-950 text-white">
      <Girih className="text-white/[0.06]" fade="right" size={96} spotlight />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 size-[34rem] rounded-full bg-firuza-500/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 size-[28rem] rounded-full bg-brand-500/25 blur-3xl" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-transparent" />

      <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <Eyebrow tone="light" className="mb-6">
            Exclusive for tourists
          </Eyebrow>
          <h1 className="mb-6 text-[2.4rem] leading-[1.08] font-semibold text-balance md:text-[3.6rem]">
            Refund on your purchases in <span className="text-tilla-300 italic">Uzbekistan</span>
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/75">
            Shopping in Uzbekistan just got better. Enjoy a seamless tax-free experience with the Soliq app. No limits, instant cash, or card refunds.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-tilla-300 px-6 py-3.5 font-semibold text-brand-950 transition hover:bg-tilla-200"
            >
              <QrCode className="size-5" />
              Get QR code
            </button>
            <a
              href={storeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 font-semibold transition hover:border-tilla-300 hover:text-tilla-200"
            >
              Download Soliq app
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <img
            src="https://cdn.soliqservis.uz/service/taxfree-main/75b566a2-5493-4ea3-a52b-b7a75f396cf6.png"
            alt=""
            className="mx-auto w-full max-w-lg animate-float"
          />
          <a
            href={STORE_LINKS.taplink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-0 left-0 flex max-w-64 items-center gap-4 rounded-xl border border-white/12 bg-brand-950/70 p-4 backdrop-blur-md transition hover:border-tilla-300/60 sm:-left-4"
          >
            <span className="shrink-0 rounded-lg bg-white p-1">
              <img src="/assets/images/soliq-app/taplink(11).png" alt="Taplink" className="size-20" />
            </span>
            <span className="text-sm leading-snug font-medium text-white/85">
              <QrCode className="mb-1 size-4 text-tilla-300" />
              Tax Free QR — scan once, you're done
            </span>
          </a>
        </div>
      </div>

      <Modal
        open={qrOpen}
        onCancel={() => setQrOpen(false)}
        footer={null}
        width={440}
        centered
        title={
          <span className="flex items-center gap-2">
            <QrCode className="size-5" />
            Scan the QR code with your phone camera
          </span>
        }
      >
        <a href={storeLink} target="_blank" rel="noopener noreferrer">
          <img src="/assets/images/soliq-app/Unversal_link.svg" alt="soliq-mobile-app" className="mx-auto w-full max-w-xs" />
        </a>
      </Modal>
    </section>
  );
}

/** Afzalliklar — asosiy saytdagi xizmatlar kabi raqamlangan chiziqli to'r */
export function EnAdvantages() {
  return (
    <section className="container-page mt-24">
      <EnSectionTitle
        title="Discover Uzbekistan's tax advantages"
        subtitle="We've simplified the process so you can focus on enjoying the beauty of our Silk Road treasures."
      />
      <div className="grid overflow-hidden rounded-xl border-t border-l border-line bg-surface sm:grid-cols-2 lg:grid-cols-4">
        {EN_ADVANTAGES.map((adv, i) => (
          <Reveal key={adv.to} delay={i * 70} className="border-r border-b border-line">
            <Link
              to={adv.to}
              className="group relative flex h-full flex-col p-6 transition-colors duration-300 hover:bg-brand-900 dark:hover:bg-brand-800"
            >
              <Girih className="text-white/[0.09] opacity-0 transition duration-500 group-hover:opacity-100" fade="radial" size={64} />
              <span className="relative mb-8 flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-lg border border-line bg-surface-2 transition group-hover:border-white/10 group-hover:bg-white">
                  <img src={adv.icon} alt="" className="size-8" />
                </span>
                <span className="font-display text-2xl text-tilla-400">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <h3 className="relative mb-2 font-display text-lg leading-snug font-semibold transition group-hover:text-white">{adv.title}</h3>
              <p className="relative mb-6 flex-1 text-sm text-muted transition group-hover:text-white/70">{adv.desc}</p>
              <span className="relative inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:text-tilla-200 dark:text-brand-300">
                Learn more
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** "The Seamless Process" — `detailed` bo'lsa batafsil 6 qadam va eslatmalar ham ko'rsatiladi */
export function EnProcess({ detailed = false }: { detailed?: boolean }) {
  return (
    <>
      {detailed && (
        <EnPageHeader eyebrow="How it works" title="Tax Free refund procedure in Uzbekistan" subtitle="Step-by-step guide for tourists" />
      )}

      <section className="container-page mt-24">
        <EnSectionTitle center title="The seamless process" subtitle="Four simple steps to get your Tax Free before you fly home." />
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* qadamlarni bog'lovchi tilla chiziq */}
          <div aria-hidden className="absolute top-12 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-tilla-400/70 to-transparent lg:block" />
          {EN_PROCESS.map((s, i) => (
            <Reveal key={s.step} delay={i * 80} className="card group relative overflow-hidden p-6 text-center">
              <Girih className="text-brand-900/[0.05] dark:text-white/[0.04]" fade="radial" size={56} />
              <span className="relative mx-auto mb-6 grid size-14 rotate-45 place-items-center rounded-lg bg-brand-900 ring-4 ring-surface transition group-hover:bg-brand-700">
                <span className="-rotate-45 font-display text-xl font-semibold text-tilla-200">{i + 1}</span>
              </span>
              <h3 className="relative mb-2 font-display text-lg font-semibold">{s.title}</h3>
              <p className="relative mb-4 text-sm text-ink/80">{s.desc}</p>
              <p className="relative inline-block border-t border-tilla-300/60 pt-3 text-xs font-semibold text-tilla-700 dark:text-tilla-300">{s.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {detailed && (
        <section className="container-page mt-24 max-w-4xl">
          <EnSectionTitle title="Step-by-step guide" />
          <ol className="relative space-y-8 border-l border-tilla-300 pl-10 dark:border-tilla-500/40">
            {EN_DETAILED_STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="absolute top-0 -left-[58px] grid size-9 rotate-45 place-items-center rounded-md bg-brand-900 ring-4 ring-page">
                  <span className="-rotate-45 font-display text-sm font-semibold text-tilla-200">{i + 1}</span>
                </span>
                <h4 className="mb-1 font-display text-lg font-semibold">{step.title}</h4>
                <p className="text-ink/80">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="relative mt-12 overflow-hidden rounded-xl border border-tilla-200 bg-tilla-50 p-6 md:p-8 dark:border-tilla-500/20 dark:bg-tilla-500/10">
            <Girih className="text-tilla-500/[0.14] dark:text-white/[0.04]" fade="left" size={64} />
            <h3 className="relative mb-4 flex items-center gap-2 font-display text-xl font-semibold">
              <CheckCircle2 className="size-5 text-firuza-600 dark:text-firuza-300" />
              Important notes
            </h3>
            <ul className="relative space-y-3">
              {EN_NOTES.map((note) => (
                <li key={note} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-tilla-500" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
