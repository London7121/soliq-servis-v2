import { useState } from 'react';
import { Button, DatePicker, Table, Tag } from 'antd';
import { Eraser } from 'lucide-react';
import type { Dayjs } from 'dayjs';
import type { ServiceStatItem } from '@/api/services.api';
import { useServiceStats } from '@/queries/services.queries';
import { formatNumber } from '@/lib/format';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';
import { ServiceSelect } from './ServiceSelect';

const total = (s: ServiceStatItem) => s.detail + s.call_click + s.procurement_click + s.leads;

export default function ServicesStatsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [range, setRange] = useState<[Dayjs | null, Dayjs | null] | null>(null);
  const [serviceId, setServiceId] = useState<number>();

  const { data, isFetching } = useServiceStats({
    page,
    limit,
    from: range?.[0]?.format('YYYY-MM-DD'),
    to: range?.[1]?.format('YYYY-MM-DD'),
    service_id: serviceId,
  });

  const clear = () => {
    setRange(null);
    setServiceId(undefined);
    setPage(1);
  };

  return (
    <>
      <AdminPageHeader
        title="Mahsulotlar va xizmatlar statistikasi"
        subtitle={data?.from && data.to ? `${data.from} — ${data.to}` : undefined}
        actions={
          <>
            <DatePicker.RangePicker
              value={range}
              format="DD.MM.YYYY"
              onChange={(v) => {
                setRange(v);
                setPage(1);
              }}
            />
            <ServiceSelect
              value={serviceId}
              onChange={(id) => {
                setServiceId(id);
                setPage(1);
              }}
            />
            <Button icon={<Eraser className="size-4" />} onClick={clear}>
              Tozalash
            </Button>
          </>
        }
      />
      <AdminCard>
        <Table<ServiceStatItem>
          rowKey="service_id"
          loading={isFetching}
          dataSource={data?.stats}
          scroll={{ x: 1000 }}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.count,
            showSizeChanger: true,
            onChange: (p, size) => {
              setPage(size !== limit ? 1 : p);
              setLimit(size);
            },
          }}
          columns={[
            { title: 'ID', dataIndex: 'service_id', width: 64 },
            {
              title: 'Xizmat',
              render: (_, s) => (
                <div>
                  <b>{s.name_uz}</b>
                  <p className="text-xs text-slate-500">
                    {s.contact_email} {s.contact_phone && `· ${s.contact_phone}`}
                  </p>
                </div>
              ),
            },
            { title: 'Holati', width: 90, render: (_, s) => <Tag color={s.is_public ? 'green' : 'red'}>{s.is_public ? 'Faol' : 'NoFaol'}</Tag> },
            { title: 'Ko‘rishlar', dataIndex: 'detail', width: 100, align: 'right', render: formatNumber },
            { title: 'Qo‘ng‘iroq', dataIndex: 'call_click', width: 100, align: 'right', render: formatNumber },
            { title: 'Davlat xaridlari', dataIndex: 'procurement_click', width: 120, align: 'right', render: formatNumber },
            { title: 'Murojaatlar', dataIndex: 'leads', width: 110, align: 'right', render: formatNumber },
            {
              title: 'Jami',
              width: 90,
              align: 'right',
              sorter: (a, b) => total(a) - total(b),
              render: (_, s) => <b className="text-brand-700">{formatNumber(total(s))}</b>,
            },
          ]}
        />
      </AdminCard>
    </>
  );
}
