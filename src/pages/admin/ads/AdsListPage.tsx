import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Button, Image, Popconfirm, Switch, Table, Tooltip } from 'antd';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { adsApi, type AdItem } from '@/api/ads.api';
import { getErrorMessage } from '@/api/client';
import { formatDate } from '@/lib/format';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';

export default function AdsListPage() {
  const { t } = useTranslation();
  const { message } = App.useApp();
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data, isFetching } = useQuery({
    queryKey: ['ads', 'admin', { page, limit }],
    queryFn: () => adsApi.adminList({ page, limit }),
    placeholderData: keepPreviousData,
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ['ads'] });

  const remove = useMutation({
    mutationFn: adsApi.adminDelete,
    onSuccess: () => {
      void refresh();
      message.success('O‘chirildi');
    },
    onError: (e) => message.error(getErrorMessage(e)),
  });

  const togglePublic = useMutation({
    mutationFn: ({ id, value }: { id: number; value: boolean }) => adsApi.adminSetPublic(id, value),
    onSuccess: () => void refresh(),
    onError: (e) => message.error(getErrorMessage(e)),
  });

  return (
    <>
      <AdminPageHeader
        title={t('ADS.LIST.TITLE')}
        actions={
          <Link to="/admin/ads/new">
            <Button type="primary" icon={<Plus className="size-4" />}>
              {t('ADS.LIST.ADD')}
            </Button>
          </Link>
        }
      />
      <AdminCard>
        <Table<AdItem>
          rowKey="id"
          loading={isFetching}
          dataSource={data?.items}
          scroll={{ x: 760 }}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.total,
            showSizeChanger: true,
            onChange: (p, size) => {
              setPage(size !== limit ? 1 : p);
              setLimit(size);
            },
          }}
          columns={[
            { title: t('COMMON.N'), width: 64, render: (_, __, i) => (page - 1) * limit + i + 1 },
            {
              title: 'Rasm',
              width: 120,
              render: (_, ad) => {
                const src = ad.image_uz || ad.image_ru || ad.image_en;
                return src ? <Image src={src} width={96} height={56} className="rounded-lg object-contain" /> : '—';
              },
            },
            {
              title: t('ADS.LIST.NAME'),
              render: (_, ad) => <span className="font-medium break-all">{ad.url ?? ad.name ?? '—'}</span>,
            },
            { title: t('COMMON.DATE'), width: 130, render: (_, ad) => formatDate(ad.created_at ?? ad.createdAt) },
            {
              title: t('COMMON.STATUS'),
              width: 110,
              render: (_, ad) => (
                <Switch
                  size="small"
                  checked={ad.is_public ?? true}
                  loading={togglePublic.isPending && togglePublic.variables?.id === ad.id}
                  onChange={(value) => togglePublic.mutate({ id: ad.id, value })}
                />
              ),
            },
            {
              title: t('COMMON.ACTIONS'),
              width: 110,
              align: 'right',
              render: (_, ad) => (
                <div className="flex justify-end gap-1">
                  <Tooltip title={t('COMMON.EDIT')}>
                    <Link to={`/admin/ads/edit/${ad.id}`}>
                      <Button type="text" icon={<Pencil className="size-4" />} />
                    </Link>
                  </Tooltip>
                  <Popconfirm title={t('COMMON.CONFIRM_DELETE')} okButtonProps={{ danger: true }} onConfirm={() => remove.mutateAsync(ad.id)}>
                    <Button type="text" danger icon={<Trash2 className="size-4" />} />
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
