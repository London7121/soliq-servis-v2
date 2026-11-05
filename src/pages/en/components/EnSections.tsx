import { useState } from 'react';
import { Link } from 'react-router';
import { Modal } from 'antd';
import { ArrowRight, CheckCircle2, QrCode } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { EN_ADVANTAGES, EN_DETAILED_STEPS, EN_NOTES, EN_PROCESS, STORE_LINKS, storeLinkForDevice } from '@/data/taxfree-en';

export function EnHero() {
  const [qrOpen, setQrOpen] = useState(false);
  const storeLink = storeLinkForDevice();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-surface to-brand-50 dark:from-brand-950/50 dark:via-page dark:to-page">
      <div className="pointer-events-none absolute -top-40 -right-20 size-[36rem] rounded-full bg-sky-300/25 blur-3xl" />
      <div className="container-page relative grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
        <div className="animate-fade-up">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-line dark:bg-surface">
            🌍 Exclusive for Tourists
          </span>
          <h1 className="mb-5 text-4xl leading-tight font-extrabold md:text-6xl">
            Refund on Your Purchases in <span className="bg-gradient-to-r from-sky-500 to-brand-700 bg-clip-text text-transparent">Uzbekistan</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg text-muted">
            Shopping in Uzbekistan just got better. Enjoy a seamless tax-free experience with the Soliq app. No limits, instant cash, or card refunds.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setQrOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 font-bold text-page transition hover:opacity-90">
              Get QR Code
              <QrCode className="size-5" />
            </button>
            <a href={storeLink} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line bg-surface px-6 py-3 font-bold transition hover:border-sky-400">
              Download Soliq App
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <img src="https://cdn.soliqservis.uz/service/taxfree-main/75b566a2-5493-4ea3-a52b-b7a75f396cf6.png" alt="" className="mx-auto w-full max-w-lg animate-float" />
          <div className="card absolute bottom-0 left-0 flex max-w-60 flex-col items-center gap-2 p-4 text-center sm:-left-4">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <QrCode className="size-5 text-sky-600" />
              Tax Free QR – Scan Once, You're Done
            </span>
            <a href={STORE_LINKS.taplink} target="_blank" rel="noopener noreferrer">
              <img src="/assets/images/soliq-app/taplink(11).png" alt="Taplink" className="size-28" />
            </a>
          </div>
        </div>
      </div>

      <Modal open={qrOpen} onCancel={() => setQrOpen(false)} footer={null} width={440} centered title={<span className="flex items-center gap-2"><QrCode className="size-5" />Scan the QR code with your phone camera</span>}>
        <a href={storeLink} target="_blank" rel="noopener noreferrer">
          <img src="/assets/images/soliq-app/Unversal_link.svg" alt="soliq-mobile-app" className="mx-auto w-full max-w-xs" />
        </a>
      </Modal>
    </section>
  );
}

export function EnAdvantages() {
  return (
    <section className="container-page mt-16">
      <div className="mb-8 max-w-2xl">
        <h2 className="text-3xl font-extrabold">Discover Uzbekistan's Tax Advantages</h2>
        <p className="mt-2 text-muted">We've simplified the process so you can focus on enjoying the beauty of our Silk Road treasures.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {EN_ADVANTAGES.map((adv, i) => (
          <Reveal key={adv.to} delay={i * 70}>
            <Link to={adv.to} className="card card-hover group flex h-full flex-col border-r-[5px] p-6" style={{ borderRightColor: adv.color }}>
              <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-surface-2">
                <img src={adv.icon} alt="" className="size-8" />
              </span>
              <h3 className="mb-2 text-lg font-bold">{adv.title}</h3>
              <p className="mb-4 flex-1 text-sm text-muted">{adv.desc}</p>
              <ArrowRight className="size-5 text-muted transition group-hover:translate-x-1 group-hover:text-ink" />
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
      <section className="container-page mt-16">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold">The Seamless Process</h2>
          <p className="mt-2 text-muted">Four simple steps to get your Tax Free before you fly home.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EN_PROCESS.map((s, i) => (
            <Reveal key={s.step} delay={i * 80} className="card relative overflow-hidden p-6">
              <span className="pointer-events-none absolute -top-4 -right-2 font-display text-8xl font-extrabold text-sky-100 dark:text-sky-500/10">{s.step}</span>
              <div className="relative">
                <span className="mb-4 grid size-10 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-brand-600 font-bold text-white">{i + 1}</span>
                <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
                <p className="mb-3 text-sm text-ink/80">{s.desc}</p>
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {detailed && (
        <section className="container-page mt-16 max-w-4xl">
          <h1 className="text-3xl font-extrabold">Tax Free Refund Procedure in Uzbekistan</h1>
          <h3 className="mt-1 mb-8 text-lg text-muted">Step-by-Step Guide for Tourists</h3>
          <ol className="relative space-y-6 border-l-2 border-sky-200 pl-8 dark:border-sky-900">
            {EN_DETAILED_STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="absolute top-0 -left-[49px] grid size-8 place-items-center rounded-full bg-sky-500 text-sm font-bold text-white ring-4 ring-page">
                  {i + 1}
                </span>
                <h4 className="mb-1 font-bold">{step.title}</h4>
                <p className="text-ink/80">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="card mt-10 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold">
              <CheckCircle2 className="size-5 text-emerald-500" />
              Important Notes
            </h3>
            <ul className="space-y-2.5">
              {EN_NOTES.map((note) => (
                <li key={note} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-500" />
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
