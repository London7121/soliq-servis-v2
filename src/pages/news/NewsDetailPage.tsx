import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Image, Result, Skeleton } from 'antd';
import { ArrowLeft, Check, Link2, Newspaper } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Linkify } from '@/components/ui/Linkify';
import { PatternPanel } from '@/components/ui/Ornament';
import { TelegramIcon, FacebookIcon } from '@/components/ui/SocialLinks';
import { usePageSeo } from '@/components/system/SeoManager';
import { usePublicNews, usePublicNewsItem } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { DateBadge, paragraphs, toNewsView } from './news-view';

/** /news/:id — bitta yangilik: to'liq matn, ulashish tugmalari va boshqa yangiliklar */
export default function NewsDetailPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const id = Number(useParams().id);
  const { data: item, isLoading } = usePublicNewsItem(id);
  const news = item ? toNewsView(item, lang) : null;

  usePageSeo(news ? { title: news.title, description: paragraphs(news.body)[0], image: news.image } : null);

  const crumbs = [{ label: t('NEWS.TITLE'), to: '/news' }];

  if (isLoading) {
    return (
      <>
        <PageHero title={<Skeleton.Input active className="!h-12 !w-[min(40rem,80vw)]" />} breadcrumbs={crumbs} />
        <section className="container-page mt-10 max-w-4xl">
          <Skeleton active paragraph={{ rows: 10 }} />
        </section>
      </>
    );
  }

  if (!news) {
    return (
      <section className="container-page py-16">
        <Result
          status="404"
          title={t('UI.NOT_FOUND')}
          extra={
            <Link to="/news" className="font-semibold text-brand-700 dark:text-brand-300">
              {t('HOME.ALL_NEWS')}
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <>
      <PageHero title={news.title} breadcrumbs={[...crumbs, { label: news.title.length > 60 ? `${news.title.slice(0, 60)}…` : news.title }]} />

      <section className="container-page mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <DateBadge date={news.date} />
            <ShareButtons title={news.title} />
          </div>

          {news.image && (
            <div className="mb-8 overflow-hidden rounded-xl border border-line bg-surface-2 [&_.ant-image]:!block [&_img]:!max-h-[560px] [&_img]:!w-full [&_img]:object-cover">
              <Image src={news.image} alt={news.title} />
            </div>
          )}

          <div className="space-y-4 text-[1.05rem] leading-[1.8] text-ink/90 first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-5xl first-letter:leading-none first-letter:font-semibold first-letter:text-tilla-600">
            {paragraphs(news.body).map((p, i) => (
              <p key={i}>
                <Linkify text={p} />
              </p>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <Link to="/news" className="group inline-flex items-center gap-2 font-semibold text-brand-700 dark:text-brand-300">
              <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
              {t('HOME.ALL_NEWS')}
            </Link>
            <ShareButtons title={news.title} />
          </div>
        </article>

        <OtherNews currentId={news.id} />
      </section>
    </>
  );
}

function ShareButtons({ title }: { title: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const url = typeof window === 'undefined' ? '' : window.location.href;
  const enc = encodeURIComponent;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard ruxsat berilmagan */
    }
  };

  const btn =
    'grid size-9 place-items-center rounded-lg border border-line text-ink/80 transition hover:border-tilla-400 hover:text-brand-700 dark:hover:text-brand-300';

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t('NEWS_DETAIL.SHARE')}</span>
      <a className={btn} href={`https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
        <TelegramIcon className="size-4" />
      </a>
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <FacebookIcon className="size-4" />
      </a>
      <button type="button" className={btn} onClick={copy} aria-label={t('NEWS_DETAIL.COPY_LINK')} title={copied ? t('NEWS_DETAIL.COPIED') : t('NEWS_DETAIL.COPY_LINK')}>
        {copied ? <Check className="size-4 text-firuza-600" /> : <Link2 className="size-4" />}
      </button>
    </div>
  );
}

/** O'ng ustun: so'nggi yangiliklar (joriysidan tashqari) */
function OtherNews({ currentId }: { currentId: number }) {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { data } = usePublicNews({ page: 1, limit: 6 });
  const others = (data?.items ?? [])
    .filter((n) => n.id !== currentId)
    .slice(0, 4)
    .map((n) => toNewsView(n, lang));

  if (!others.length) return null;

  return (
    <aside className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start">
      <PatternPanel tone="brand" accent="top" fade="right" className="rounded-t-xl">
        <p className="px-5 py-4 font-display text-lg font-semibold">{t('NEWS_DETAIL.OTHER')}</p>
      </PatternPanel>
      <ul className="divide-y divide-line rounded-b-xl border border-t-0 border-line bg-surface">
        {others.map((n) => (
          <li key={n.id}>
            <Link to={`/news/${n.id}`} className="group flex gap-3 p-4 transition hover:bg-surface-2">
              <span className="size-16 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                {n.image ? (
                  <img src={n.image} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <span className="grid size-full place-items-center text-muted">
                    <Newspaper className="size-6" />
                  </span>
                )}
              </span>
              <span className="min-w-0">
                <span className="line-clamp-3 text-sm leading-snug font-medium text-ink transition group-hover:text-brand-700 dark:group-hover:text-brand-300">
                  {n.title}
                </span>
                {n.date && <span className="mt-1 block text-xs text-muted">{n.date}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
