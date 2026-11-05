import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Button, Popconfirm, Table, Tag, Tooltip } from 'antd';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { newsApi, type NewsItem } from '@/api/news.api';
import { getErrorMessage } from '@/api/client';
import { formatDate } from '@/lib/format';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';

export default function NewsListPage() {
  const { t } = useTranslation();
  const { message } = App.useApp();
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data, isFetching } = useQuery({
    queryKey: ['news', 'admin', { page, limit }],
    queryFn: () => newsApi.adminList({ page, limit }),
    placeholderData: keepPreviousData,
  });

  const remove = useMutation({
    // Admin endpoint ishlamasa — eski REST endpoint orqali o'chiramiz
    mutationFn: (id: number) => newsApi.adminDelete(id).catch(() => newsApi.legacy.delete(id)),
    onSuccess: () => {
      // Sahifadagi oxirgi yozuv o'chirilsa — oldingi sahifaga o'tamiz
      if (data && data.items.length === 1 && page > 1) setPage((p) => p - 1);
      void qc.invalidateQueries({ queryKey: ['news'] });
      message.success('O‘chirildi');
    },
    onError: (e) => message.error(getErrorMessage(e)),
  });

  return (
    <>
      <AdminPageHeader
        title={t('NEWS.TITLE')}
        actions={
          <Link to="/admin/news-list/new">
            <Button type="primary" icon={<Plus className="size-4" />}>
              {t('NEWS.LIST.CREATE')}
            </Button>
          </Link>
        }
      />
      <AdminCard>
        <Table<NewsItem>
          rowKey="id"
          loading={isFetching}
          dataSource={data?.items}
          scroll={{ x: 720 }}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.total,
            showSizeChanger: true,
            pageSizeOptions: [10, 20, 50],
            onChange: (p, size) => {
              setPage(size !== limit ? 1 : p);
              setLimit(size);
            },
          }}
          columns={[
            { title: t('COMMON.N'), width: 64, render: (_, __, i) => (page - 1) * limit + i + 1 },
            {
              title: t('NEWS.LIST.TITLE'),
              render: (_, n) => <b>{n.title_uz || n.title_ru || n.title_en || '—'}</b>,
            },
            { title: t('COMMON.DATE'), width: 130, render: (_, n) => formatDate(n.created_at || n.createdAt) },
            {
              title: t('COMMON.STATUS'),
              width: 120,
              render: (_, n) => <Tag color={n.is_public ? 'green' : 'red'}>{n.is_public ? t('COMMON.ACTIVE') : t('COMMON.BLOCKED')}</Tag>,
            },
            {
              title: t('COMMON.ACTIONS'),
              width: 110,
              align: 'right',
              render: (_, n) => (
                <div className="flex justify-end gap-1">
                  <Tooltip title={t('COMMON.EDIT')}>
                    <Link to={`/admin/news-edit/${n.id}`}>
                      <Button type="text" icon={<Pencil className="size-4" />} />
                    </Link>
                  </Tooltip>
                  <Popconfirm title={t('COMMON.CONFIRM_DELETE')} okButtonProps={{ danger: true }} onConfirm={() => remove.mutateAsync(n.id)}>
                    <Button type="text" danger icon={<Trash2 className="size-4" />} aria-label={t('COMMON.DELETE')} />
                  </Popconfirm>
                </div>
              ),
            },
          ]}
        />
      </AdminCard>
    </>
  );
}
