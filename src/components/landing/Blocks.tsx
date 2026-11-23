import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Collapse, Image } from 'antd';
import { CheckCircle2, Download, ExternalLink, FileText, Globe, MessageCircle, Phone, Send, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { AppVideo } from '@/components/media/AppVideo';
import { Eyebrow, Girih, OrnamentRule } from '@/components/ui/Ornament';

/**
 * Xizmat sahifalarining umumiy bloklari (ESF, Virtual kassa, Soliq App, Tax Free ...).
 * Matnlar tarjima kaliti sifatida beriladi.
 */

export function Section({ title, subtitle, children, className = '', id }: { title?: ReactNode; subtitle?: ReactNode; children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`container-page mt-20 md:mt-24 ${className}`}>
      {title && (
        <div className="mb-10 max-w-3xl">
          <h2 className="text-[1.75rem] leading-tight font-semibold text-ink md:text-[2.25rem]">{title}</h2>
          <OrnamentRule className="mt-4" />
          {subtitle && <p className="mt-4 text-muted">{subtitle}</p>}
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
        <Reveal key={key} delay={i * 50} className="card card-hover flex gap-3.5 p-5">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-firuza-500 dark:text-firuza-300" />
          <p className="leading-snug font-medium">{t(key)}</p>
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
          <Reveal key={item.title} delay={i * 50} className="card card-hover group relative overflow-hidden p-6">
            <Girih className="text-brand-900/[0.06] transition duration-500 group-hover:text-tilla-500/[0.16] dark:text-white/[0.04]" fade="radial" size={56} />
            <span aria-hidden className="absolute top-0 left-6 h-[3px] w-10 bg-tilla-400 transition-all duration-300 group-hover:w-20" />
            <span className="relative mb-5 grid size-12 place-items-center rounded-lg border border-brand-100 bg-brand-50 dark:border-brand-500/20 dark:bg-brand-500/10">
              {typeof Icon === 'string' ? <img src={Icon} alt="" className="size-6 dark:invert" /> : <Icon className="size-6 text-brand-700 dark:text-brand-300" />}
            </span>
            <h3 className="relative font-display text-[1.05rem] leading-snug font-semibold">{t(item.title)}</h3>
            {item.text && <p className="relative mt-2 text-sm text-muted">{t(item.text)}</p>}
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
                <div className="grid size-full place-items-center font-display text-6xl font-semibold text-tilla-300/70 dark:text-tilla-500/40">{String(i + 1).padStart(2, '0')}</div>
              )}
            </div>
            <div className="flex gap-3 p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-md bg-brand-900 font-display text-sm font-semibold text-tilla-200">{i + 1}</span>
              <p className="text-sm leading-snug">{t(step.text)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Image.PreviewGroup>
  );
}

/** Poster bilan video — Video.js player (components/media/AppVideo) */
export function PosterVideo({ src, poster, title }: { src: string; poster?: string; title?: string }) {
  return <AppVideo src={src} poster={poster} title={title} />;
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
          <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-brand-700 transition group-hover:border-tilla-300 group-hover:text-tilla-600 dark:text-brand-300">
            <FileText className="size-6" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block leading-snug font-medium">{t(doc.title)}</span>
            <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-300">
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
      className="card !border-line [&_.ant-collapse-header]:!py-5 [&_.ant-collapse-header]:!font-semibold [&_.ant-collapse-item-active_.ant-collapse-header]:!text-brand-700 dark:[&_.ant-collapse-item-active_.ant-collapse-header]:!text-brand-300 [&_.ant-collapse-expand-icon]:!text-tilla-500"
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
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-900 text-tilla-200 transition group-hover:bg-brand-700">
              <Icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-muted">{t(item.label)}</span>
              <span className="block truncate font-semibold">{item.value}</span>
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
    <section className={`relative overflow-hidden text-white ${tone === 'brand' ? 'bg-brand-900' : 'bg-[#0a0f1f]'}`}>
      <Girih className="text-white/[0.06]" fade="right" spotlight />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-20 size-[28rem] rounded-full bg-firuza-500/20 blur-3xl" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-tilla-500 via-tilla-300 to-transparent" />
      <div className={`container-page relative grid gap-12 py-16 md:py-24 ${aside ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center' : ''}`}>
        <div className="min-w-0 animate-fade-up">
          {eyebrow && <Eyebrow tone="light" className="mb-5">{eyebrow}</Eyebrow>}
          <h1 className="text-[2.1rem] leading-[1.12] font-semibold text-balance [overflow-wrap:anywhere] md:text-5xl xl:text-[3.4rem]">{title}</h1>
          {subtitle && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{subtitle}</div>}
          {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && <div className="animate-fade-up [animation-delay:150ms]">{aside}</div>}
      </div>
    </section>
  );
}

/** Hero ichidagi tugma-havola: solid — tilla, ghost — ingichka chegarali */
export function HeroButton({ href, children, variant = 'solid' }: { href: string; children: ReactNode; variant?: 'solid' | 'ghost' }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-semibold transition ${
        variant === 'solid'
          ? 'bg-tilla-300 text-brand-950 hover:bg-tilla-200'
          : 'border border-white/25 text-white hover:border-tilla-300 hover:text-tilla-200'
      }`}
    >
      {children}
    </a>
  );
}
