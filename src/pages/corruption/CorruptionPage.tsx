import { useDeferredValue, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image } from 'antd';
import { ExternalLink, FileText, Globe, Info, Mail, Megaphone, Phone, PhoneCall, Scale, Search, Send, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Girih } from '@/components/ui/Ornament';
import { Reveal } from '@/components/ui/Reveal';
import { normalize } from '@/lib/search-index';
import {
  CORRUPTION_CONTACTS,
  CORRUPTION_DOCUMENTS,
  CORRUPTION_PHONES,
  type CorruptionContact,
  type CorruptionFile,
} from '@/data/corruption';

const CONTACT_ICONS: Record<CorruptionContact['icon'], LucideIcon> = {
  mail: Mail,
  phone: Phone,
  send: Send,
  globe: Globe,
};

/**
 * "Korrupsiyaga qarshi kurash" — bir sahifada uch bo'lim (yorliqlar o'rniga, tepadagi tugmalar bilan sakraladi):
 *  1. Xabar berish kanallari (eng muhimi — birinchi), hududiy ishonch telefonlari qidiruv bilan;
 *  2. Me'yoriy hujjatlar (Qonunlar / Farmon va qarorlar / Ichki hujjatlar);
 *  3. Manfaatlar to'qnashuvi.
 */
export default function CorruptionPage() {
  const { t } = useTranslation();
  const jumps: { id: string; label: string; Icon: LucideIcon }[] = [
    { id: 'kanallar', label: t('CORRUPTION.JUMP_REPORT'), Icon: Megaphone },
    { id: 'hujjatlar', label: t('CORRUPTION.JUMP_DOCS'), Icon: Scale },
    { id: 'toqnashuv', label: t('CORRUPTION.JUMP_CONFLICT'), Icon: Users },
  ];

  return (
    <>
      <PageHero
        title={t('NAV.CORRUPTION')}
        subtitle={t('CORRUPTION.SUBTITLE')}
        eyebrow={t('CORRUPTION.EYEBROW')}
        icon={ShieldCheck}
        breadcrumbs={[{ label: t('NAV.CORRUPTION') }]}
        footer={
          <div className="grid gap-3 sm:grid-cols-3">
            {jumps.map(({ id, label, Icon }, i) => (
              <a key={id} href={`#${id}`} className="glass group flex items-center gap-3 rounded-xl px-4 py-3.5 transition hover:-translate-y-0.5">
                <span className="font-display text-xl font-medium text-tilla-300 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-sm font-semibold">{label}</span>
                <Icon className="size-5 text-white/60 transition group-hover:text-tilla-200" />
              </a>
            ))}
          </div>
        }
      />

      <section id="kanallar" className="container-page mt-12 scroll-mt-[calc(var(--header-h)+24px)]">
        <ChannelsTab />
      </section>

      <section id="hujjatlar" className="container-page mt-16 scroll-mt-[calc(var(--header-h)+24px)]">
        <SectionHead index="02" title={t('CORRUPTION.JUMP_DOCS')} />
        <DocumentsTab />
      </section>

      <section id="toqnashuv" className="container-page mt-16 scroll-mt-[calc(var(--header-h)+24px)]">
        <SectionHead index="03" title={t('CORRUPTION.JUMP_CONFLICT')} />
        <ConflictTab />
      </section>
    </>
  );
}

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-6 flex items-end gap-4">
      <span className="font-display text-5xl leading-none font-medium text-tilla-400/70 tabular-nums">{index}</span>
      <h2 className="text-[1.6rem] leading-tight font-semibold md:text-[2rem]">{title}</h2>
      <span className="mb-2 hidden h-px flex-1 bg-gradient-to-r from-tilla-400/60 to-transparent sm:block" />
    </div>
  );
}

function FileList({ files }: { files: CorruptionFile[] }) {
  const docs = files.filter((f) => f.type !== 'image');
  const images = files.filter((f) => f.type === 'image');

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-2">
      {docs.map((file) => (
        <a
          key={file.url + file.name}
          href={file.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-4 rounded-2xl border border-line bg-surface p-4 transition duration-300 hover:-translate-y-0.5 hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)] md:p-5"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-900 text-tilla-200 transition group-hover:rotate-[-6deg] dark:bg-brand-700">
            <FileText className="size-5" />
          </span>
          <span className="min-w-0 flex-1 leading-snug font-medium break-words text-ink">{file.name}</span>
          <ExternalLink className="mt-1 size-4 shrink-0 text-muted group-hover:text-brand-600" />
        </a>
      ))}
      {images.length > 0 && (
        <Image.PreviewGroup>
          <div className="grid gap-4 pt-2 md:grid-cols-2 lg:col-span-2">
            {images.map((img) => (
              <Image key={img.url} src={img.url} alt={img.name} className="rounded-xl" />
            ))}
          </div>
        </Image.PreviewGroup>
      )}
    </div>
  );
}

function ConflictTab() {
  const section = CORRUPTION_DOCUMENTS.find((s) => s.value === '4');
  return section ? <FileList files={section.files} /> : null;
}

function DocumentsTab() {
  const sections = CORRUPTION_DOCUMENTS.filter((s) => ['1', '2', '3'].includes(s.value));
  const [active, setActive] = useState(sections[0]?.value ?? '1');
  const current = sections.find((s) => s.value === active);

  return (
    <div>
      <div role="tablist" className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {sections.map((s) => {
          const on = s.value === active;
          return (
            <button
              key={s.value}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(s.value)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                on ? 'border-brand-900 bg-brand-900 text-white dark:border-brand-700 dark:bg-brand-700' : 'border-line bg-surface text-ink/75 hover:border-tilla-300'
              }`}
            >
              {s.category}
              <span className={`rounded-full px-1.5 text-xs tabular-nums ${on ? 'bg-tilla-400 text-brand-950' : 'bg-surface-2 text-muted'}`}>{s.files.length}</span>
            </button>
          );
        })}
      </div>
      {current && (
        <div key={current.value} className="animate-fade-up">
          <FileList files={current.files} />
        </div>
      )}
    </div>
  );
}

function ChannelsTab() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const q = normalize(useDeferredValue(query));
  const phones = q ? CORRUPTION_PHONES.filter((p) => normalize(p.region).includes(q)) : CORRUPTION_PHONES;

  return (
    <div className="space-y-12">
      {/* Xabar bering — to'q panel, kanallar shisha kartochkalarda */}
      <div className="relative overflow-hidden rounded-3xl bg-brand-950 p-6 text-white md:p-10">
        <Girih className="text-white/[0.05]" fade="radial" size={72} />
        <span aria-hidden className="absolute -bottom-32 -left-20 size-96 rounded-full bg-firuza-400/15 blur-3xl" />
        <span aria-hidden className="absolute -top-28 right-0 size-80 rounded-full bg-tilla-400/15 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-tilla-300 uppercase">
              <span className="font-display text-base">01</span>
              {t('CORRUPTION.JUMP_REPORT')}
            </p>
            <h2 className="mt-4 text-[1.8rem] leading-tight font-semibold md:text-[2.3rem]">{t('CORRUPTION.REPORT_TITLE')}</h2>
            <p className="mt-5 leading-relaxed text-white/75">
              Agar Siz soliq xizmati xodimining oʻz mansab yoki xizmat mavqeidan shaxsiy manfaatlarini yoxud oʻzga shaxslarning
              manfaatlarini koʻzlab moddiy yoki nomoddiy naf olish maqsadida qonunga xilof ravishda foydalanishi, xuddi
              shuningdek bunday nafni qonunga xilof ravishda taqdim etishi kabi holatlardan xabardor boʻlsangiz, quyidagi aloqa
              kanallari orqali murojaat qilishingiz mumkin.
            </p>
            <div className="mt-6 flex gap-4 rounded-2xl border border-tilla-300/30 bg-tilla-300/10 p-5">
              <Info className="size-6 shrink-0 text-tilla-300" />
              <div>
                <p className="mb-1 font-bold text-tilla-200">{t('UI.NOTE')}</p>
                <p className="text-sm text-white/75">
                  Murojaatlar toʻgʻrisidagi qonun hujjatlarini buzganlik, xuddi shuningdek tuhmat va haqoratdan iborat murojaat
                  berganlik belgilangan tartibda javobgarlikka sabab boʻladi.
                </p>
                <p className="mt-2 text-xs font-semibold text-tilla-200/70">“Jismoniy va yuridik shaxslarning murojaatlari toʻgʻrisida”gi Qonun, 38-modda</p>
              </div>
            </div>
          </div>

          <div className="grid content-start gap-4 sm:grid-cols-2">
            {CORRUPTION_CONTACTS.map((item, i) => {
              const Icon = CONTACT_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={i * 70} className="glass rounded-2xl p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-tilla-400 text-brand-950">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="text-xs text-white/55">{t('UI.CONTACT_INFO')}</p>
                    </div>
                  </div>
                  {item.type === 'email' && (
                    <a href={`mailto:${item.value}`} className="font-semibold break-all text-tilla-200 hover:text-white">
                      {item.value}
                    </a>
                  )}
                  {item.type === 'link' && (
                    <a href={item.value} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-tilla-200 hover:text-white">
                      {item.label}
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                  {item.type === 'phones' && (
                    <div className="space-y-2">
                      {item.values.map((p) => (
                        <div key={p.tel} className="flex items-center justify-between gap-2 text-sm">
                          <span className="text-white/60">{p.label}</span>
                          <a href={`tel:${p.tel}`} className="font-bold text-tilla-200 hover:text-white">
                            {p.display}
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hududiy ishonch telefonlari — qidiruv bilan kartochkalar */}
      <div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[1.5rem] leading-tight font-semibold md:text-[1.8rem]">{t('UI.TAX_PHONES')}</h2>
          <label className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-tilla-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('CORRUPTION.REGION_SEARCH')}
              aria-label={t('CORRUPTION.REGION_SEARCH')}
              className="h-11 w-full rounded-xl border border-line bg-surface pr-4 pl-11 text-sm text-ink outline-none placeholder:text-muted focus:border-tilla-400 focus:ring-4 focus:ring-tilla-400/15"
            />
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {phones.map((p, i) => (
            <div
              key={p.region}
              className="group animate-fade-up rounded-2xl border border-line bg-surface p-5 transition hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]"
              style={{ animationDelay: `${Math.min(i, 9) * 30}ms` }}
            >
              <p className="mb-4 flex items-start gap-3 font-display leading-snug font-semibold">
                <span className="text-sm text-tilla-500 tabular-nums">{String(CORRUPTION_PHONES.indexOf(p) + 1).padStart(2, '0')}</span>
                {p.region}
              </p>
              <PhoneRow label={t('UI.SECURITY')} value={p.security} />
              <PhoneRow label={t('UI.TRUST_PHONE')} value={p.trust} />
            </div>
          ))}
          {phones.length === 0 && <p className="col-span-full py-10 text-center text-muted">{t('SEARCH.EMPTY', { query })}</p>}
        </div>
      </div>
    </div>
  );
}

function PhoneRow({ label, value }: { label: string; value: string }) {
  return (
    <a href={`tel:${value}`} className="mt-1.5 flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-surface-2">
      <span className="text-muted">{label}</span>
      <span className="inline-flex items-center gap-2 font-semibold text-brand-700 tabular-nums dark:text-brand-300">
        <PhoneCall className="size-3.5 text-tilla-500" />
        {value}
      </span>
    </a>
  );
}
