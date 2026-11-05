import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Table, Tag } from 'antd';
import { surveyingApi, type SurveyingRequest } from '@/api/surveying.api';
import { SURVEYING_SERVICES } from '@/data/surveying';
import { formatDateTime } from '@/lib/format';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';

const serviceTitle = (id: number) => SURVEYING_SERVICES.find((s) => s.id === id)?.title ?? `#${id}`;

/** Marksheyderlik xizmatiga kelgan arizalar */
export default function SurveyingAdminPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data, isFetching } = useQuery({
    queryKey: ['surveying', { page, limit }],
    queryFn: () => surveyingApi.list({ page, limit }),
    select: (res) => res.data,
    placeholderData: keepPreviousData,
  });

  return (
    <>
      <AdminPageHeader title="Marksheyderlik arizalari" subtitle={data ? `Jami: ${data.count}` : undefined} />
      <AdminCard>
        <Table<SurveyingRequest>
          rowKey="id"
          loading={isFetching}
          dataSource={data?.requests}
          scroll={{ x: 1300 }}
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
            { title: '#', dataIndex: 'id', width: 64 },
            {
              title: 'Xizmat turlari',
              width: 320,
              render: (_, r) =>
                r.service_type?.length ? (
                  <div className="flex flex-wrap gap-1">
                    {r.service_type.map((id) => (
                      <Tag key={id} color="orange" className="!m-0 !whitespace-normal">
                        {serviceTitle(id)}
                      </Tag>
                    ))}
                  </div>
                ) : (
                  '—'
                ),
            },
            { title: 'Kompaniya nomi', dataIndex: 'company_name', render: (v: string) => <b>{v}</b> },
            { title: 'STIR', dataIndex: 'company_tin', width: 110, render: (v: string) => <code>{v}</code> },
            { title: 'Viloyat', dataIndex: 'region' },
            { title: 'Tuman', dataIndex: 'district' },
            { title: 'Kon', dataIndex: 'mine' },
            { title: 'Mahsulot nomi', dataIndex: 'product' },
            { title: 'Telefon', dataIndex: 'phone_number', width: 140, render: (v: string) => <a href={`tel:${v}`}>{v}</a> },
            { title: 'Sana', width: 150, render: (_, r) => formatDateTime(r.created_at) },
          ]}
        />
      </AdminCard>
    </>
  );
}
