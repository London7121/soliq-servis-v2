import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Empty, Image, Masonry, Modal, Pagination, Skeleton } from 'antd';
import { ArrowRight, CalendarDays, Newspaper } from 'lucide-react';
import dayjs from 'dayjs';
import { PageHero } from '@/components/ui/PageHero';
import { Linkify } from '@/components/ui/Linkify';
import { usePublicNews } from '@/queries/content.queries';
import { useLanguageStore, type Lang } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';
import type { NewsItem } from '@/api/news.api';

const PAGE_SIZE = 10;
/** Kartochkada ko'rsatiladigan matn uzunligi */
const EXCERPT_LIMIT = 220;
const MASONRY_COLUMNS = { xs: 1, sm: 2, lg: 3 };

interface NewsView {
  id: number;
  title: string;
  body: string;
  image: string;
  /** Backend sanani bir kun keyin saqlaydi — eski versiyadagidek bir kun ayiramiz */
  date?: string;
}

function toView(item: NewsItem, lang: Lang): NewsView {
  const created = item.created_at || item.createdAt;
  const d = created ? dayjs(created) : null;
  return {
    id: item.id,
    title: pickLocalized(item, 'title', lang),
    body: pickLocalized(item, 'body', lang),
    image: pickLocalized(item, 'image', lang),
    date: d && d.isValid() && d.year() > 1 ? d.subtract(1, 'day').format('D MMM YYYY') : undefined,
  };
}

const paragraphs = (body: string) => body.split(/\n+/).filter((p) => p.trim());

export default function NewsPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const { data, isLoading, isError } = usePublicNews({ page, limit: PAGE_SIZE });
  const [opened, setOpened] = useState<NewsView | null>(null);

  const news = (data?.items ?? []).map((item) => toView(item, lang));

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
            itemRender={({ data: n, index }) => <NewsCard news={n} index={index} onOpen={() => setOpened(n)} />}
          />
        )}

        {!!data && data.total > PAGE_SIZE && (
          <div className="flex justify-center pt-10">
            <Pagination current={page} pageSize={PAGE_SIZE} total={data.total} showSizeChanger={false} onChange={changePage} />
          </div>
        )}
      </section>

      <NewsModal news={opened} onClose={() => setOpened(null)} />
    </>
  );
}

function DateBadge({ date, light = false }: { date?: string; light?: boolean }) {
  if (!date) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        light ? 'bg-black/45 text-white backdrop-blur' : 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
      }`}
    >
      <CalendarDays className="size-3.5" />
      {date}
    </span>
  );
}

function NewsCard({ news, index, onOpen }: { news: NewsView; index: number; onOpen: () => void }) {
  const { t } = useTranslation();
  const text = paragraphs(news.body).join(' ');
  const excerpt = text.length > EXCERPT_LIMIT ? `${text.slice(0, EXCERPT_LIMIT).trimEnd()}…` : text;

  return (
    <article
      className="card group animate-fade-up cursor-pointer overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
      style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
      onClick={onOpen}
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
        <div className="flex items-center justify-between bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white">
          <Newspaper className="size-8 opacity-80" />
          <DateBadge date={news.date} light />
        </div>
      )}

      <div className="p-5">
        <h3 className="mb-2 text-lg leading-snug font-bold text-ink transition group-hover:text-brand-700 dark:group-hover:text-brand-300">{news.title}</h3>
        {excerpt && <p className="mb-4 text-sm leading-relaxed text-muted">{excerpt}</p>}
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
          {t('NEWS1.EXPAND')}
          <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

function NewsModal({ news, onClose }: { news: NewsView | null; onClose: () => void }) {
  return (
    <Modal open={!!news} onCancel={onClose} footer={null} width={860} centered destroyOnHidden styles={{ body: { padding: 0 } }}>
      {news && (
        <article className="max-h-[85vh] overflow-y-auto">
          {news.image && (
            <div className="bg-surface-2 [&_.ant-image]:!block [&_img]:!max-h-[440px] [&_img]:!w-full [&_img]:object-cover">
              <Image src={news.image} alt={news.title} />
            </div>
          )}
          <div className="p-6 md:p-8">
            <DateBadge date={news.date} />
            <h2 className="mt-3 mb-5 text-2xl leading-snug font-extrabold">{news.title}</h2>
            <div className="space-y-3 leading-relaxed text-ink/85">
              {paragraphs(news.body).map((p, i) => (
                <p key={i}>
                  <Linkify text={p} />
                </p>
              ))}
            </div>
          </div>
        </article>
      )}
    </Modal>
  );
}
