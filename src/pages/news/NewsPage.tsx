import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Empty, Image, Pagination, Skeleton } from 'antd';
import { CalendarDays, ChevronDown, ChevronUp } from 'lucide-react';
import dayjs from 'dayjs';
import { PageHero } from '@/components/ui/PageHero';
import { Linkify } from '@/components/ui/Linkify';
import { usePublicNews } from '@/queries/content.queries';
import { useLanguageStore } from '@/stores/language.store';
import { pickLocalized } from '@/lib/localize';
import type { NewsItem } from '@/api/news.api';

const PAGE_SIZE = 10;
/** Shundan uzun matn qisqartirib ko'rsatiladi */
const EXCERPT_LIMIT = 350;

export default function NewsPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const { data, isLoading, isError } = usePublicNews({ page, limit: PAGE_SIZE });

  const changePage = (next: number) => {
    setSearchParams(next > 1 ? { page: String(next) } : {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <PageHero title={t('NEWS.TITLE')} breadcrumbs={[{ label: t('NEWS.TITLE') }]} />

      <section className="container-page mt-10 space-y-5">
        {isLoading &&
          Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="card grid gap-6 p-5 md:grid-cols-[320px_1fr]">
              <Skeleton.Node active className="!h-52 !w-full" />
              <Skeleton active paragraph={{ rows: 4 }} />
            </div>
          ))}

        {(isError || (!isLoading && !data?.items.length)) && (
          <div className="card py-16">
            <Empty description={false} />
          </div>
        )}

        {data?.items.map((item) => <NewsRow key={item.id} item={item} />)}

        {!!data && data.total > PAGE_SIZE && (
          <div className="flex justify-center pt-4">
            <Pagination current={page} pageSize={PAGE_SIZE} total={data.total} showSizeChanger={false} onChange={changePage} />
          </div>
        )}
      </section>
    </>
  );
}

function NewsRow({ item }: { item: NewsItem }) {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const [expanded, setExpanded] = useState(false);

  const title = pickLocalized(item, 'title', lang);
  const body = pickLocalized(item, 'body', lang);
  const image = pickLocalized(item, 'image', lang);
  const createdAt = item.created_at || item.createdAt;

  const paragraphs = body.split(/\n+/).filter((p) => p.trim());
  const isLong = paragraphs.join(' ').length > EXCERPT_LIMIT;
  const visible = expanded || !isLong ? paragraphs : truncateParagraphs(paragraphs, EXCERPT_LIMIT);

  return (
    <article className="card grid animate-fade-up gap-6 overflow-hidden p-4 md:grid-cols-[320px_1fr] md:p-5">
      <div className="overflow-hidden rounded-2xl bg-surface-2 [&_.ant-image]:!block [&_img]:!h-56 [&_img]:!w-full [&_img]:object-cover md:[&_img]:!h-full md:[&_img]:max-h-80">
        {image ? <Image src={image} alt={title} /> : <div className="h-56" />}
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full bg-brand-50 px-3 py-1 font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
            {t('NEWS.TITLE')}
          </span>
          {createdAt && dayjs(createdAt).year() > 1 && (
            <span className="flex items-center gap-1.5 text-muted">
              <CalendarDays className="size-4" />
              {/* Backend sanani bir kun keyin saqlaydi — eski versiyadagidek bir kun ayiramiz */}
              {dayjs(createdAt).subtract(1, 'day').format('D MMM YYYY')}
            </span>
          )}
        </div>

        <h3 className="mb-3 text-xl leading-snug font-bold text-ink">{title}</h3>

        <div className="space-y-2.5 leading-relaxed text-ink/80">
          {visible.map((para, i) => (
            <p key={i}>
              <Linkify text={para} />
            </p>
          ))}
        </div>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-xl bg-surface-2 px-4 py-2 text-sm font-semibold text-ink transition hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/5"
          >
            {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
            {expanded ? t('NEWS1.COLLAPSE') : t('NEWS1.EXPAND')}
          </button>
        )}
      </div>
    </article>
  );
}

function truncateParagraphs(paragraphs: string[], limit: number): string[] {
  const result: string[] = [];
  let count = 0;
  for (const p of paragraphs) {
    if (count >= limit) break;
    const remaining = limit - count;
    result.push(p.length <= remaining ? p : `${p.slice(0, remaining)}…`);
    count += p.length;
  }
  return result;
}
