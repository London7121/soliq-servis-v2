import { Link, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Empty, Masonry, Pagination, Skeleton } from 'antd';
import { ArrowRight, Newspaper } from 'lucide-react';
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
      <PageHero title={t('NEWS.TITLE')} breadcrumbs={[{ label: t('NEWS.TITLE') }]} />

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

        {news.length > 0 && (
          <Masonry
            columns={MASONRY_COLUMNS}
            gutter={20}
            items={news.map((n) => ({ key: n.id, data: n }))}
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

function NewsCard({ news, index }: { news: NewsView; index: number }) {
  const { t } = useTranslation();
  const text = paragraphs(news.body).join(' ');
  const excerpt = text.length > EXCERPT_LIMIT ? `${text.slice(0, EXCERPT_LIMIT).trimEnd()}…` : text;

  return (
    <Link
      to={`/news/${news.id}`}
      className="card group block animate-fade-up overflow-hidden transition duration-300 hover:border-tilla-300 hover:shadow-[var(--shadow-card-hover)]"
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
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
          {t('NEWS1.EXPAND')}
          <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
