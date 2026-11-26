import { Link, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Empty, Masonry, Pagination, Skeleton } from 'antd';
import { ArrowRight, Clock, Newspaper } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { usePublicNews } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { DateBadge, paragraphs, toNewsView, type NewsView } from './news-view';
import { PatternPanel } from '@/components/ui/Ornament';

const PAGE_SIZE = 10;
/** Kartochkada ko'rsatiladigan matn uzunligi */
const EXCERPT_LIMIT = 220;
const MASONRY_COLUMNS = { xs: 1, sm: 2, lg: 3 };

export default function NewsPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const { data, isLoading, isError } = usePublicNews({ page, limit: PAGE_SIZE });

  const news = (data?.items ?? []).map((item) => toNewsView(item, lang));

  const changePage = (next: number) => {
    setSearchParams(next > 1 ? { page: String(next) } : {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <PageHero title={t('NEWS.TITLE')} eyebrow={t('NEWS.EYEBROW')} icon={Newspaper} breadcrumbs={[{ label: t('NEWS.TITLE') }]} />

      <section className="container-page mt-10">
        {isLoading && (
          <Masonry
            columns={MASONRY_COLUMNS}
            gutter={20}
            items={[260, 340, 220, 300, 240, 320].map((h, i) => ({
              key: i,
              data: h,
              children: <Skeleton.Node active className="!w-full !rounded-[var(--radius-card)]" style={{ height: h }} />,
            }))}
          />
        )}

        {(isError || (!isLoading && news.length === 0)) && (
          <div className="card py-16">
            <Empty description={false} />
          </div>
        )}

        {/* 1-sahifada: bosh mavzu + "eng so'nggi" ro'yxati (gazeta birinchi sahifasidek) */}
        {page === 1 && news.length >= 4 && <FrontPage news={news.slice(0, 4)} />}

        {news.length > 0 && (
          <Masonry
            columns={MASONRY_COLUMNS}
            gutter={20}
            items={(page === 1 && news.length >= 4 ? news.slice(4) : news).map((n) => ({ key: n.id, data: n }))}
            itemRender={({ data: n, index }) => <NewsCard news={n} index={index} />}
          />
        )}

        {!!data && data.total > PAGE_SIZE && (
          <div className="flex justify-center pt-10">
            <Pagination current={page} pageSize={PAGE_SIZE} total={data.total} showSizeChanger={false} onChange={changePage} />
          </div>
        )}
      </section>
    </>
  );
}

/** O'qish vaqti (daqiqa): ~200 so'z/daqiqa */
const readMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

function ReadTime({ body, className = '' }: { body: string; className?: string }) {
  const { t } = useTranslation();
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs ${className}`}>
      <Clock className="size-3.5" />
      {t('NEWS.READ_MIN', { count: readMinutes(body) })}
    </span>
  );
}

/** Bosh mavzu (katta, rasm ustida sarlavha) + keyingi 3 ta yangilik raqamlangan ro'yxatda */
function FrontPage({ news }: { news: NewsView[] }) {
  const { t } = useTranslation();
  const [lead, ...rest] = news;
  return (
    <div className="mb-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Link
        to={`/news/${lead.id}`}
        className="group relative flex min-h-[420px] animate-fade-up flex-col justify-end overflow-hidden rounded-2xl bg-brand-950 text-white md:min-h-[520px]"
      >
        {lead.image && (
          <img src={lead.image} alt="" className="absolute inset-0 size-full object-cover transition duration-[1.6s] ease-out group-hover:scale-105" />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/55 to-transparent" />
        <span className="relative p-6 md:p-9">
          <span className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-tilla-400 px-3 py-1 text-xs font-bold tracking-wide text-brand-950 uppercase">{t('NEWS.LEAD')}</span>
            <DateBadge date={lead.date} light />
            <ReadTime body={lead.body} className="glass rounded-full px-2.5 py-1 font-semibold text-white" />
          </span>
          <span className="block max-w-3xl font-display text-2xl leading-tight font-semibold text-balance md:text-[2.2rem]">{lead.title}</span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-tilla-200">
            {t('NEWS1.EXPAND')}
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </span>
        </span>
      </Link>

      <div className="flex flex-col rounded-2xl border border-line bg-surface">
        <p className="border-b border-line px-6 py-4 text-xs font-semibold tracking-[0.16em] text-tilla-700 uppercase dark:text-tilla-300">{t('NEWS.LATEST')}</p>
        <ol className="flex flex-1 flex-col divide-y divide-line">
          {rest.map((n, i) => (
            <li key={n.id} className="flex-1 animate-fade-up" style={{ animationDelay: `${120 + i * 80}ms` }}>
              <Link to={`/news/${n.id}`} className="group flex h-full items-center gap-4 px-6 py-4 transition hover:bg-surface-2/60">
                <span className="font-display text-3xl font-medium text-tilla-400/70 tabular-nums transition group-hover:text-tilla-500">
                  {String(i + 2).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-3 font-display leading-snug font-semibold text-ink transition group-hover:text-brand-700 dark:group-hover:text-tilla-200">
                    {n.title}
                  </span>
                  <span className="mt-1.5 flex items-center gap-3 text-muted">
                    {n.date && <span className="text-xs">{n.date}</span>}
                    <ReadTime body={n.body} />
                  </span>
                </span>
                {n.image && <img src={n.image} alt="" loading="lazy" className="size-20 shrink-0 rounded-xl object-cover transition duration-500 group-hover:scale-105" />}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function NewsCard({ news, index }: { news: NewsView; index: number }) {
  const { t } = useTranslation();
  const text = paragraphs(news.body).join(' ');
  const excerpt = text.length > EXCERPT_LIMIT ? `${text.slice(0, EXCERPT_LIMIT).trimEnd()}…` : text;

  return (
    <Link
      to={`/news/${news.id}`}
      data-tilt="3"
      className="group block animate-fade-up overflow-hidden rounded-2xl border border-line bg-surface hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]"
      style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
    >
      {news.image ? (
        <div className="relative overflow-hidden bg-surface-2">
          {/* Rasm o'z nisbatida — masonry'ning mohiyati shunda */}
          <img src={news.image} alt={news.title} loading="lazy" className="w-full object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute top-3 left-3">
            <DateBadge date={news.date} light />
          </div>
        </div>
      ) : (
        <PatternPanel tone="brand" accent="top" fade="right">
          <div className="flex items-center justify-between p-5">
            <Newspaper className="size-8 text-tilla-300" />
            <DateBadge date={news.date} light />
          </div>
        </PatternPanel>
      )}

      <div className="p-5">
        <h3 className="mb-2 font-display text-lg leading-snug font-semibold text-ink transition group-hover:text-brand-700 dark:group-hover:text-brand-300">{news.title}</h3>
        {excerpt && <p className="mb-4 text-sm leading-relaxed text-muted">{excerpt}</p>}
        <span className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
            {t('NEWS1.EXPAND')}
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </span>
          <ReadTime body={news.body} className="text-muted" />
        </span>
      </div>
    </Link>
  );
}
