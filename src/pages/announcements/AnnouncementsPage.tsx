import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Button, Empty, Modal, Segmented, Skeleton, Tag } from 'antd';
import {
  Ban,
  CalendarDays,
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
} from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Linkify } from '@/components/ui/Linkify';
import { PhoneLinks } from '@/components/ui/PhoneLinks';
import { usePublicVacancies } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { formatDate } from '@/lib/format';
import { ANNOUNCEMENT_TAGS, toAnnouncement, type Announcement, type AnnouncementType, type I18nText } from '@/lib/announcement';

export default function AnnouncementsPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { data: rows = [], isLoading } = usePublicVacancies();
  const [type, setType] = useState<AnnouncementType | 'all'>('all');
  const [selected, setSelected] = useState<Announcement | null>(null);

  const announcements = useMemo(() => rows.map(toAnnouncement), [rows]);
  const visible = type === 'all' ? announcements : announcements.filter((a) => a.type === type);

  return (
    <>
      <PageHero title={t('NAV.ANNOUNCEMENTS')} breadcrumbs={[{ label: t('NAV.ANNOUNCEMENTS') }]} />

      <section className="container-page mt-8">
        <Segmented
          size="large"
          value={type}
          onChange={(v) => setType(v as AnnouncementType | 'all')}
          options={[
            { value: 'all', label: 'Barchasi' },
            { value: 'job', label: ANNOUNCEMENT_TAGS.job.label[lang] },
            { value: 'info', label: ANNOUNCEMENT_TAGS.info.label[lang] },
          ]}
          className="mb-6"
        />

        {isLoading && (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="card p-6">
                <Skeleton active />
              </div>
            ))}
          </div>
        )}

        {!isLoading && visible.length === 0 && (
          <div className="card py-16">
            <Empty />
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} onOpen={() => setSelected(a)} />
          ))}
        </div>
      </section>

      <AnnouncementModal announcement={selected} onClose={() => setSelected(null)} />
    </>
  );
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

function AnnouncementCard({ announcement: a, onOpen }: { announcement: Announcement; onOpen: () => void }) {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const apply = useApply();
  const description = a.description[lang] ?? '';

  return (
    <article className={`card flex flex-col p-6 transition ${a.expired ? 'opacity-60' : 'card-hover'}`}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <TypeTag type={a.type} />
        {a.date && (
          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
            <CalendarDays className="size-4" />
            {formatDate(a.date)}
          </span>
        )}
      </div>

      {a.subtitle && <h3 className="mb-2 text-lg leading-snug font-bold">{a.subtitle[lang]}</h3>}
      <p className="mb-5 line-clamp-2 flex-1 text-muted">{description.slice(0, 90)}…</p>

      {a.expired && (
        <p className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600 dark:bg-red-500/10 dark:text-red-400">
          <Ban className="size-4 shrink-0" />
          {t(a.type === 'info' ? 'ANNOUNCEMENTS.annc_closed_info' : 'ANNOUNCEMENTS.annc_disabled', { date: a.expireDate })}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Button icon={<Eye className="size-4" />} onClick={onOpen} disabled={a.expired}>
          {t('TAXPAY.MORE')}
        </Button>
        {a.email && (
          <Button type="primary" icon={<Send className="size-4" />} onClick={() => apply(a)} disabled={a.expired}>
            {t('VACANCIES.APPLY')}
          </Button>
        )}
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
            {a.image && <img src={a.image} alt="" className="w-full rounded-2xl" />}
            <div className="flex flex-wrap items-center gap-2">
              <TypeTag type={a.type} />
              {a.date && <span className="text-sm text-muted">{formatDate(a.date)}</span>}
            </div>
            {a.subtitle && <h3 className="text-xl font-extrabold">{a.subtitle[lang]}</h3>}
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
              <DetailList title={t('ANNOUNCEMENTS.requirements')} items={a.requirements} Icon={Info} tone="text-amber-600" />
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
            <DetailList title={t('ANNOUNCEMENTS.benefits')} items={a.benefits} Icon={Star} tone="text-emerald-600" />

            {a.email && (
              <div className="space-y-3 rounded-2xl border border-line bg-surface p-4">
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
