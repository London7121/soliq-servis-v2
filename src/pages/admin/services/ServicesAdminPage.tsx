import { useDeferredValue, useEffect, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { App, Button, Descriptions, Drawer, Image, Input, Popconfirm, Skeleton, Switch, Table, Tabs, Tag, Tooltip } from 'antd';
import { ArrowDown, ArrowUp, Eye, Pencil, Plus, Save, Search, Trash2 } from 'lucide-react';
import { servicesApi, type ServiceItem } from '@/api/services.api';
import { useAdminServices, useInvalidateServices } from '@/queries/services.queries';
import { formatDateTime } from '@/lib/format';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';
import { ServiceFormDrawer } from './ServiceFormDrawer';

export default function ServicesAdminPage() {
  const { message } = App.useApp();
  const invalidate = useInvalidateServices();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search.trim());

  const { data, isFetching } = useAdminServices({ page, limit, search: deferredSearch });

  // Tartibni o'zgartirish uchun sahifadagi ro'yxatning lokal nusxasi
  const [rows, setRows] = useState<ServiceItem[]>([]);
  const [orderChanged, setOrderChanged] = useState(false);
  useEffect(() => {
    setRows(data?.services ?? []);
    setOrderChanged(false);
  }, [data]);

  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<ServiceItem | null>(null);
  const [viewId, setViewId] = useState<number | null>(null);

  const remove = useMutation({
    mutationFn: servicesApi.adminDelete,
    onSuccess: () => {
      message.success('O‘chirildi');
      void invalidate();
    },
    onError: () => message.error('O‘chirishda xatolik'),
  });

  const togglePublic = useMutation({
    mutationFn: (item: ServiceItem) => servicesApi.adminSetPublic(item.id, !item.is_public),
    onSuccess: (_, item) => {
      message.success(`Holat: ${item.is_public ? 'NoFaol' : 'Faol'}`);
      void invalidate();
    },
    onError: () => message.error('Holatni yangilashda xatolik'),
  });

  const reorder = useMutation({
    mutationFn: () => servicesApi.adminReorder(rows.map((r) => r.id)),
    onSuccess: () => {
      message.success('Tartib saqlandi');
      void invalidate();
    },
    onError: () => {
      message.error('Tartibni saqlashda xatolik yuz berdi');
      setRows(data?.services ?? []);
      setOrderChanged(false);
    },
  });

  const move = (index: number, dir: -1 | 1) => {
    const next = [...rows];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target]!, next[index]!];
    setRows(next);
    setOrderChanged(true);
  };

  return (
    <>
      <AdminPageHeader
        title="Mahsulotlar va xizmatlar"
        subtitle="Barcha xizmatlar ro‘yxati"
        actions={
          <>
            <Input
              allowClear
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              prefix={<Search className="size-4 text-slate-400" />}
              placeholder="Qidirish..."
              className="!w-64"
            />
            {orderChanged && (
              <Button icon={<Save className="size-4" />} loading={reorder.isPending} onClick={() => reorder.mutate()}>
                Tartibni saqlash
              </Button>
            )}
            <Button
              type="primary"
              icon={<Plus className="size-4" />}
              onClick={() => {
                setEditItem(null);
                setFormOpen(true);
              }}
            >
              Yangi qo‘shish
            </Button>
          </>
        }
      />

      <AdminCard>
        <Table<ServiceItem>
          rowKey="id"
          loading={isFetching}
          dataSource={rows}
          scroll={{ x: 980 }}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.count,
            showSizeChanger: true,
            pageSizeOptions: [10, 20, 50],
            onChange: (p, size) => {
              setPage(size !== limit ? 1 : p);
              setLimit(size);
            },
          }}
          columns={[
            {
              title: 'Tartib',
              width: 90,
              render: (_, __, i) => (
                <div className="flex gap-0.5">
                  <Button size="small" type="text" icon={<ArrowUp className="size-3.5" />} disabled={i === 0} onClick={() => move(i, -1)} />
                  <Button size="small" type="text" icon={<ArrowDown className="size-3.5" />} disabled={i === rows.length - 1} onClick={() => move(i, 1)} />
                </div>
              ),
            },
            { title: 'Rasm', width: 80, render: (_, item) => (item.image ? <Image src={item.image} width={48} height={48} className="rounded-lg object-cover" /> : null) },
            { title: 'Nomi (UZ)', dataIndex: 'name_uz', render: (v: string) => <b>{v}</b> },
            {
              title: 'Turi',
              dataIndex: 'kind',
              width: 100,
              render: (v: string) => <Tag color={v === 'free' ? 'green' : 'gold'}>{v === 'free' ? 'Bepul' : 'Pullik'}</Tag>,
            },
            { title: 'Narxi (UZ)', dataIndex: 'price_uz', ellipsis: true },
            {
              title: 'Holati',
              width: 110,
              render: (_, item) => (
                <Tooltip title="Bosib holatni almashtiring">
                  <Switch
                    checked={item.is_public}
                    checkedChildren="Faol"
                    unCheckedChildren="NoFaol"
                    loading={togglePublic.isPending && togglePublic.variables?.id === item.id}
                    onChange={() => togglePublic.mutate(item)}
                  />
                </Tooltip>
              ),
            },
            { title: 'Yaratilgan', width: 150, render: (_, item) => formatDateTime(item.created_at) },
            {
              title: 'Amallar',
              width: 130,
              align: 'right',
              render: (_, item) => (
                <div className="flex justify-end gap-1">
                  <Tooltip title="Ko‘rish">
                    <Button type="text" icon={<Eye className="size-4" />} onClick={() => setViewId(item.id)} />
                  </Tooltip>
                  <Tooltip title="Tahrirlash">
                    <Button
                      type="text"
                      icon={<Pencil className="size-4" />}
                      onClick={() => {
                        setEditItem(item);
                        setFormOpen(true);
                      }}
                    />
                  </Tooltip>
                  <Popconfirm title={`"${item.name_uz}" xizmatini o‘chirmoqchimisiz?`} okText="Ha" cancelText="Yo‘q" okButtonProps={{ danger: true }} onConfirm={() => remove.mutateAsync(item.id)}>
                    <Button type="text" danger icon={<Trash2 className="size-4" />} />
                  </Popconfirm>
                </div>
              ),
            },
          ]}
        />
      </AdminCard>

      <ServiceFormDrawer open={formOpen} item={editItem} onClose={() => setFormOpen(false)} />
      <ServiceDetailDrawer id={viewId} onClose={() => setViewId(null)} />
    </>
  );
}

function ServiceDetailDrawer({ id, onClose }: { id: number | null; onClose: () => void }) {
  const { data: item, isLoading } = useQuery({
    queryKey: ['services', 'admin', 'detail', id],
    queryFn: () => servicesApi.adminGetById(id!),
    select: (res) => res.data,
    enabled: !!id,
  });

  return (
    <Drawer open={!!id} onClose={onClose} size={720} title="Xizmat tafsilotlari">
      {isLoading && <Skeleton active />}
      {item && (
        <div className="space-y-5">
          <div className="flex gap-4">
            {item.image && <Image src={item.image} width={112} className="rounded-xl object-cover" />}
            <div className="space-y-2">
              <h3 className="text-lg font-bold">{item.name_uz}</h3>
              <div className="flex flex-wrap gap-1">
                <Tag color={item.is_public ? 'green' : 'red'}>{item.is_public ? 'Faol' : 'NoFaol'}</Tag>
                <Tag color="blue">{item.kind}</Tag>
                <Tag>ID: {item.id}</Tag>
              </div>
              <p className="text-xs text-slate-500">
                Yaratilgan: {formatDateTime(item.created_at)} · Yangilangan: {formatDateTime(item.updated_at)}
              </p>
            </div>
          </div>
          <Tabs
            items={(['uz', 'ru', 'en'] as const).map((l) => ({
              key: l,
              label: l.toUpperCase(),
              children: (
                <Descriptions column={1} bordered size="small">
                  {(['name', 'description', 'advantages', 'audience', 'requirements', 'price'] as const).map((f) => (
                    <Descriptions.Item key={f} label={f}>
                      <span className="whitespace-pre-line">{item[`${f}_${l}`] || '—'}</span>
                    </Descriptions.Item>
                  ))}
                </Descriptions>
              ),
            }))}
          />
          <Descriptions column={1} bordered size="small" title="Aloqa">
            <Descriptions.Item label="Email">{item.contact_email || '—'}</Descriptions.Item>
            <Descriptions.Item label="Telefon">{item.contact_phone || '—'}</Descriptions.Item>
            <Descriptions.Item label="IP telefon">{item.ip_phone || '—'}</Descriptions.Item>
            <Descriptions.Item label="Davlat xaridlari">{item.procurement_url || '—'}</Descriptions.Item>
          </Descriptions>
        </div>
      )}
    </Drawer>
  );
}
