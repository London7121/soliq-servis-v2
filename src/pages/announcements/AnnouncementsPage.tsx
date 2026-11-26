import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Button, Modal, Skeleton, Tag } from 'antd';
import {
  Ban,
  CheckCircle2,
  Eye,
  FileText,
  Info,
  ListChecks,
  MapPin,
  Send,
  Sparkles,
  Star,
  Briefcase,
  ArrowRight,
  Archive,
  ChevronDown,
  Hourglass,
  Megaphone,
  Users,
} from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Linkify } from '@/components/ui/Linkify';
import { PhoneLinks } from '@/components/ui/PhoneLinks';
import { usePublicVacancies } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { formatDate } from '@/lib/format';
import { ANNOUNCEMENT_TAGS, toAnnouncement, type Announcement, type AnnouncementType, type I18nText } from '@/lib/announcement';

/**
 * E'lonlar: tepada turlari bo'yicha filtr (soni bilan), faol e'lonlar katta "taqvim varag'i" kartochkalarda,
 * muddati o'tganlari pastda yig'iladigan "Arxiv"da. Batafsil — modal oynada.
 */
export default function AnnouncementsPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { data: rows = [], isLoading } = usePublicVacancies();
  const [type, setType] = useState<AnnouncementType | 'all'>('all');
  const [selected, setSelected] = useState<Announcement | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const announcements = useMemo(() => rows.map(toAnnouncement), [rows]);
  const filtered = type === 'all' ? announcements : announcements.filter((a) => a.type === type);
  const active = filtered.filter((a) => !a.expired);
  const archive = filtered.filter((a) => a.expired);
  const count = (k: AnnouncementType | 'all') => (k === 'all' ? announcements : announcements.filter((a) => a.type === k)).filter((a) => !a.expired).length;

  const filters: { key: AnnouncementType | 'all'; label: string; Icon: typeof Info }[] = [
    { key: 'all', label: t('ANNC.ALL'), Icon: Megaphone },
    { key: 'job', label: ANNOUNCEMENT_TAGS.job.label[lang], Icon: Briefcase },
    { key: 'info', label: ANNOUNCEMENT_TAGS.info.label[lang], Icon: Info },
  ];

  return (
    <>
      <PageHero
        title={t('NAV.ANNOUNCEMENTS')}
        subtitle={t('ANNC.SUBTITLE')}
        eyebrow={t('ANNC.EYEBROW')}
        icon={Megaphone}
        breadcrumbs={[{ label: t('NAV.ANNOUNCEMENTS') }]}
        footer={
          !isLoading && (
            <div className="flex flex-wrap gap-3">
              <span className="glass inline-flex items-center gap-3 rounded-xl px-4 py-3">
                <Briefcase className="size-5 text-tilla-300" />
                <span className="font-display text-2xl leading-none font-semibold tabular-nums">{count('job')}</span>
                <span className="text-sm text-white/70">{t('ANNC.OPEN_JOBS')}</span>
              </span>
              <span className="glass inline-flex items-center gap-3 rounded-xl px-4 py-3">
                <Info className="size-5 text-tilla-300" />
                <span className="font-display text-2xl leading-none font-semibold tabular-nums">{count('info')}</span>
                <span className="text-sm text-white/70">{t('ANNC.OPEN_INFO')}</span>
              </span>
            </div>
          )
        }
      />

      <section className="container-page mt-10">
        <div role="tablist" className="mb-8 flex gap-2 overflow-x-auto pb-1">
          {filters.map(({ key, label, Icon }) => {
            const on = type === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setType(key)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  on ? 'border-brand-900 bg-brand-900 text-white dark:border-brand-700 dark:bg-brand-700' : 'border-line bg-surface text-ink/75 hover:border-tilla-300'
                }`}
              >
                <Icon className={`size-4 ${on ? 'text-tilla-300' : 'text-tilla-500'}`} />
                {label}
                <span className={`rounded-full px-1.5 text-xs tabular-nums ${on ? 'bg-tilla-400 text-brand-950' : 'bg-surface-2 text-muted'}`}>{count(key)}</span>
              </button>
            );
          })}
        </div>

        {isLoading && (
          <div className="grid gap-5 md:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="rounded-2xl border border-line bg-surface p-6">
                <Skeleton active />
              </div>
            ))}
          </div>
        )}

        {!isLoading && active.length === 0 && (
          <div className="grid place-items-center rounded-2xl border border-dashed border-line py-16 text-center text-muted">
            <Megaphone className="mb-3 size-10 text-tilla-400" />
            {t('ANNC.EMPTY')}
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {active.map((a, i) => (
            <AnnouncementCard key={a.id} announcement={a} index={i} onOpen={() => setSelected(a)} />
          ))}
        </div>

        {archive.length > 0 && (
          <div className="mt-14">
            <button
              type="button"
              onClick={() => setArchiveOpen((v) => !v)}
              aria-expanded={archiveOpen}
              className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-surface-2/60 px-5 py-4 text-left transition hover:border-tilla-300"
            >
              <Archive className="size-5 text-muted" />
              <span className="flex-1 font-semibold">
                {t('ANNC.ARCHIVE')} <span className="text-muted tabular-nums">({archive.length})</span>
              </span>
              <ChevronDown className={`size-5 text-muted transition ${archiveOpen ? 'rotate-180' : ''}`} />
            </button>
            {archiveOpen && (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {archive.map((a, i) => (
                  <AnnouncementCard key={a.id} announcement={a} index={i} onOpen={() => setSelected(a)} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <AnnouncementModal announcement={selected} onClose={() => setSelected(null)} />
    </>
  );
}

/** "dd.mm.yyyy" yoki ISO sanani Date ga */
function parseDate(value?: string): Date | null {
  if (!value) return null;
  const m = value.match(/^(\d{2})\.(\d{2})\.(\d{4})/);
  const d = m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 23, 59) : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Ariza sahifasiga o'tish (e'lon nomi state orqali uzatiladi) */
function useApply() {
  const navigate = useNavigate();
  return (a: Announcement) =>
    navigate(`/announcements/vacancy-apply/${a.id}`, {
      state: { vacancyId: a.id, title: a.title, subtitle: a.subtitle },
    });
}

function TypeTag({ type }: { type: AnnouncementType }) {
  const lang = useLanguageStore((s) => s.lang);
  const tag = ANNOUNCEMENT_TAGS[type];
  const Icon = type === 'job' ? Briefcase : Info;
  return (
    <Tag color={tag.color} className="!m-0 !inline-flex !items-center !gap-1 !rounded-full !px-2.5 !py-0.5">
      <Icon className="size-3.5" />
      {tag.label[lang]}
    </Tag>
  );
}

function AnnouncementCard({ announcement: a, index, onOpen }: { announcement: Announcement; index: number; onOpen: () => void }) {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const apply = useApply();
  const description = a.description[lang] ?? '';
  const date = parseDate(a.date);
  const expire = parseDate(a.expireDate);
  const daysLeft = expire && !a.expired ? Math.ceil((expire.getTime() - Date.now()) / 86_400_000) : null;
  const months = t('ANNC.MONTHS', { returnObjects: true }) as string[];
  const places = a.locations.reduce((n, l) => n + (l.count || 0), 0);

  return (
    <article
      className={`annc-card group relative flex animate-fade-up overflow-hidden rounded-2xl border bg-surface transition duration-300 ${
        a.expired ? 'border-line opacity-60 grayscale' : 'border-line hover:-translate-y-1 hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]'
      }`}
      data-type={a.type}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      {/* taqvim varag'i */}
      <div className="relative flex w-24 shrink-0 flex-col items-center justify-center overflow-hidden bg-brand-900 px-2 py-5 text-white md:w-28 dark:bg-brand-800">
        <span aria-hidden className="annc-card__stripe absolute inset-x-0 top-0 h-1.5" />
        {date ? (
          <>
            <span className="font-display text-4xl leading-none font-semibold tabular-nums md:text-5xl">{date.getDate()}</span>
            <span className="mt-1.5 text-xs font-semibold tracking-wider text-tilla-300 uppercase">{months[date.getMonth()]}</span>
            <span className="text-[11px] text-white/50 tabular-nums">{date.getFullYear()}</span>
          </>
        ) : a.type === 'job' ? (
          <Briefcase className="size-8 text-tilla-300" />
        ) : (
          <Info className="size-8 text-tilla-300" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <TypeTag type={a.type} />
          {daysLeft !== null && daysLeft >= 0 && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                daysLeft <= 3 ? 'bg-red-500/10 text-red-600 dark:text-red-400' : 'bg-firuza-400/15 text-firuza-700 dark:text-firuza-300'
              }`}
            >
              <Hourglass className="size-3.5" />
              {t('ANNC.DAYS_LEFT', { count: daysLeft })}
            </span>
          )}
          {places > 0 && (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <Users className="size-3.5" />
              {t('ANNC.PLACES', { count: places })}
            </span>
          )}
        </div>

        {a.subtitle && <h3 className="mb-2 font-display text-lg leading-snug font-semibold text-ink md:text-xl">{a.subtitle[lang]}</h3>}
        <p className="mb-5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>

        {a.region && (
          <p className="mb-4 flex items-start gap-1.5 text-xs text-muted">
            <MapPin className="mt-0.5 size-3.5 shrink-0 text-tilla-500" />
            <span className="line-clamp-1">{a.region[lang].split(',').map((v) => v.trim()).join(', ')}</span>
          </p>
        )}

        {a.expired && (
          <p className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <Ban className="size-4 shrink-0" />
            {t(a.type === 'info' ? 'ANNOUNCEMENTS.annc_closed_info' : 'ANNOUNCEMENTS.annc_disabled', { date: a.expireDate })}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpen}
            disabled={a.expired}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-tilla-400 disabled:cursor-not-allowed"
          >
            <Eye className="size-4 text-tilla-500" />
            {t('TAXPAY.MORE')}
          </button>
          {a.email && (
            <button
              type="button"
              onClick={() => apply(a)}
              disabled={a.expired}
              className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed dark:bg-brand-700"
            >
              <Send className="size-4 text-tilla-300" />
              {t('VACANCIES.APPLY')}
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function DetailList({ title, items, Icon, tone }: { title: string; items: I18nText[]; Icon: typeof ListChecks; tone: string }) {
  const lang = useLanguageStore((s) => s.lang);
  if (!items.length) return null;
  return (
    <div>
      <h4 className={`mb-3 flex items-center gap-2 font-bold ${tone}`}>
        <Icon className="size-5" />
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink/85">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-muted" />
            {item[lang]}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnnouncementModal({ announcement: a, onClose }: { announcement: Announcement | null; onClose: () => void }) {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const apply = useApply();

  return (
    <Modal open={!!a} onCancel={onClose} footer={null} width={1200} centered destroyOnHidden styles={{ body: { padding: 0 } }}>
      {a && (
        <div className="grid max-h-[85vh] overflow-y-auto lg:grid-cols-[1fr_1.1fr]">
          {/* Chap: asosiy ma'lumot */}
          <div className="space-y-4 p-6 lg:border-r lg:border-line lg:p-8">
            {a.image && <img src={a.image} alt="" className="w-full rounded-xl" />}
            <div className="flex flex-wrap items-center gap-2">
              <TypeTag type={a.type} />
              {a.date && <span className="text-sm text-muted">{formatDate(a.date)}</span>}
            </div>
            {a.subtitle && <h3 className="text-xl font-semibold">{a.subtitle[lang]}</h3>}
            {a.description[lang] && <p className="leading-relaxed whitespace-pre-line text-ink/85">{a.description[lang]}</p>}
            <div className="flex flex-wrap gap-2">
              {a.region && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-600 dark:bg-red-500/10 dark:text-red-400">
                  <MapPin className="size-4" />
                  {a.region[lang].split(',').map((v) => v.trim()).join(', ')}
                </span>
              )}
              {a.typeWork && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-sm font-medium">
                  <Briefcase className="size-4" />
                  {a.typeWork[lang]}
                </span>
              )}
            </div>
            {a.anothers.length > 0 && (
              <ul className="space-y-2 border-t border-line pt-4 text-sm">
                {a.anothers.map((item, i) => (
                  <li key={i}>
                    <Linkify text={item[lang]} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* O'ng: vazifalar, talablar, ish o'rinlari */}
          <div className="space-y-6 bg-surface-2/40 p-6 lg:p-8">
            {a.regionsData.length > 0 && (
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-bold">
                  <MapPin className="size-5 text-brand-600" />
                  Ish o‘rinlari
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {a.regionsData.map((region) => (
                    <div key={region.id} className="overflow-hidden rounded-xl border border-line bg-surface">
                      <p className="bg-brand-50 px-3 py-2 text-sm font-bold text-brand-800 dark:bg-brand-500/10 dark:text-brand-300">
                        {region.name[lang]}
                      </p>
                      <ul className="divide-y divide-line text-sm">
                        {region.districts.map((d) => (
                          <li key={d.id} className="px-3 py-1.5">
                            {d.name[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <DetailList title={t('ANNOUNCEMENTS.tasks')} items={a.tasks} Icon={ListChecks} tone="text-brand-700 dark:text-brand-300" />

            <div>
              <DetailList title={t('ANNOUNCEMENTS.requirements')} items={a.requirements} Icon={Info} tone="text-tilla-600" />
              {a.apps.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {a.apps.map((app) => (
                    <a key={app.url} href={app.url} target="_blank" rel="noopener noreferrer">
                      <Button icon={<FileText className="size-4" />}>{t('ANNOUNCEMENTS.yoriqnoma')}</Button>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <DetailList title={t('ANNOUNCEMENTS.basic_functions')} items={a.basic_functions} Icon={Sparkles} tone="text-ink" />
            <DetailList title={t('ANNOUNCEMENTS.benefits')} items={a.benefits} Icon={Star} tone="text-firuza-600" />

            {a.email && (
              <div className="space-y-3 rounded-xl border border-line bg-surface p-4">
                <p className="flex gap-2 text-sm text-muted">
                  <Info className="size-4 shrink-0" />
                  {t('ANNOUNCEMENTS.email')}
                </p>
                <Button type="primary" size="large" block icon={<Send className="size-4" />} onClick={() => apply(a)} disabled={a.expired}>
                  {t('VACANCIES.APPLY')}
                </Button>
              </div>
            )}

            {a.moreData && (
              <p className="flex gap-2 rounded-xl bg-surface p-3 text-sm">
                <Info className="size-4 shrink-0 text-muted" />
                <span>
                  <PhoneLinks text={a.moreData[lang]} />
                </span>
              </p>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
