import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Collapse, Image } from 'antd';
import { CheckCircle2, Download, ExternalLink, FileText, Globe, MessageCircle, Phone, Play, Send, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Xizmat sahifalarining umumiy bloklari (ESF, Virtual kassa, Soliq App, Tax Free ...).
 * Matnlar tarjima kaliti sifatida beriladi.
 */

export function Section({ title, subtitle, children, className = '', id }: { title?: ReactNode; subtitle?: ReactNode; children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`container-page mt-16 md:mt-20 ${className}`}>
      {title && (
        <div className="mb-8 max-w-3xl">
          <h2 className="text-2xl font-extrabold text-ink md:text-3xl">{title}</h2>
          {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
}

/** Belgili ro'yxat kartochkalari */
export function CheckGrid({ items, columns = 3 }: { items: string[]; columns?: 2 | 3 | 4 }) {
  const { t } = useTranslation();
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[columns];
  return (
    <div className={`grid gap-4 ${cols}`}>
      {items.map((key, i) => (
        <Reveal key={key} delay={i * 50} className="card card-hover flex gap-3 p-5">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-400" />
          <p className="leading-snug font-semibold">{t(key)}</p>
        </Reveal>
      ))}
    </div>
  );
}

/** Ikonkali imkoniyatlar */
export function FeatureGrid({ items }: { items: { icon: string | LucideIcon; title: string; text?: string }[] }) {
  const { t } = useTranslation();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <Reveal key={item.title} delay={i * 50} className="card card-hover p-6">
            <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-sky-50 ring-1 ring-brand-100 dark:from-brand-500/10 dark:to-sky-500/5 dark:ring-brand-500/20">
              {typeof Icon === 'string' ? <img src={Icon} alt="" className="size-6 dark:invert" /> : <Icon className="size-6 text-brand-600 dark:text-brand-400" />}
            </span>
            <h3 className="leading-snug font-bold">{t(item.title)}</h3>
            {item.text && <p className="mt-2 text-sm text-muted">{t(item.text)}</p>}
          </Reveal>
        );
      })}
    </div>
  );
}

/** Raqamlangan qadamlar (rasmi kattalashtiriladi) */
export function StepsGallery({ steps }: { steps: { img?: string; text: string }[] }) {
  const { t } = useTranslation();
  return (
    <Image.PreviewGroup>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, i) => (
          <Reveal key={step.text} delay={i * 60} className="card card-hover overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden bg-surface-2 [&_.ant-image]:!size-full [&_img]:!size-full [&_img]:object-cover">
              {step.img ? (
                <Image src={step.img} alt="" />
              ) : (
                <div className="grid size-full place-items-center text-6xl font-extrabold text-brand-200 dark:text-brand-900">{i + 1}</div>
              )}
            </div>
            <div className="flex gap-3 p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
              <p className="text-sm leading-snug">{t(step.text)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Image.PreviewGroup>
  );
}

/** Poster bosilgandagina yuklanadigan video */
export function PosterVideo({ src, poster, title }: { src: string; poster?: string; title?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-black shadow-[var(--shadow-card)]">
      {playing || !poster ? (
        <video src={src} controls autoPlay={playing} playsInline preload="metadata" className="size-full" title={title} />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group size-full" aria-label="Play video">
          <img src={poster} alt="" className="size-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/35">
            <span className="grid size-20 place-items-center rounded-full bg-white/95 text-brand-700 shadow-2xl transition group-hover:scale-110">
              <Play className="ml-1 size-9 fill-current" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

/** Yuklab olinadigan hujjatlar kartochkalari (PDF / DOCX) */
export function DocumentCards({ docs }: { docs: { title: string; link: string }[] }) {
  const { t } = useTranslation();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {docs.map((doc) => (
        <a
          key={doc.title}
          href={doc.link}
          target="_blank"
          rel="noopener noreferrer"
          className="card card-hover group flex items-center gap-4 p-5"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10">
            <FileText className="size-6" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block leading-snug font-semibold">{t(doc.title)}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
              <Download className="size-3.5" />
              {t('COMMON.DOWNLOAD')}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}

/** Ko'p beriladigan savollar */
export function Faq({ items, defaultOpenAll = false }: { items: { q: string; a: string }[]; defaultOpenAll?: boolean }) {
  const { t } = useTranslation();
  return (
    <Collapse
      size="large"
      defaultActiveKey={defaultOpenAll ? items.map((_, i) => String(i)) : ['0']}
      className="card !border-line [&_.ant-collapse-header]:!font-semibold"
      items={items.map((item, i) => ({
        key: String(i),
        label: t(item.q),
        children: <p className="leading-relaxed whitespace-pre-line text-ink/80">{t(item.a)}</p>,
      }))}
    />
  );
}

export interface ContactCard {
  type: 'phone' | 'tg_channel' | 'tg_chat' | 'website';
  /** Tarjima kaliti */
  label: string;
  value: string;
  link: string;
}

const CONTACT_ICONS: Record<ContactCard['type'], LucideIcon> = {
  phone: Phone,
  tg_channel: Send,
  tg_chat: MessageCircle,
  website: Globe,
};

/** Aloqa kartochkalari: telefon, telegram kanal/chat, veb-sayt */
export function ContactCards({ items }: { items: ContactCard[] }) {
  const { t } = useTranslation();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = CONTACT_ICONS[item.type];
        const external = item.link.startsWith('http');
        return (
          <a
            key={item.link}
            href={item.link}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            className="card card-hover group flex items-center gap-4 p-5"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
              <Icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-muted">{t(item.label)}</span>
              <span className="block truncate font-bold">{item.value}</span>
            </span>
            {external && <ExternalLink className="size-4 shrink-0 text-muted opacity-0 transition group-hover:opacity-100" />}
          </a>
        );
      })}
    </div>
  );
}

/** Rangli hero (xizmat sahifalari uchun) */
export function ServiceHero({
  eyebrow,
  title,
  subtitle,
  actions,
  aside,
  tone = 'brand',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  tone?: 'brand' | 'dark';
}) {
  return (
    <section
      className={`relative overflow-hidden text-white ${
        tone === 'brand' ? 'bg-gradient-to-br from-brand-900 via-brand-700 to-sky-600' : 'bg-gradient-to-br from-slate-950 via-brand-950 to-brand-900'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.25),transparent_45%)]" />
      <div className={`container-page relative grid gap-10 py-14 md:py-20 ${aside ? 'lg:grid-cols-2 lg:items-center' : ''}`}>
        <div className="animate-fade-up">
          {eyebrow && (
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur">
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl leading-tight font-extrabold text-balance md:text-5xl">{title}</h1>
          {subtitle && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{subtitle}</div>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && <div className="animate-fade-up [animation-delay:150ms]">{aside}</div>}
      </div>
    </section>
  );
}

/** Hero ichidagi oq tugma-havola */
export function HeroButton({ href, children, variant = 'solid' }: { href: string; children: ReactNode; variant?: 'solid' | 'ghost' }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-bold transition ${
        variant === 'solid' ? 'bg-white text-brand-700 shadow-lg hover:bg-brand-50' : 'border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20'
      }`}
    >
      {children}
    </a>
  );
}
