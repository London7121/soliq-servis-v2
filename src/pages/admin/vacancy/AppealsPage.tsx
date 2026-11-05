import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Button, Descriptions, Drawer, Input, Skeleton, Table } from 'antd';
import { Download, Eraser, Eye, FileSpreadsheet, Search } from 'lucide-react';
import { vacancyApi, type VacancyApplication } from '@/api/vacancy.api';
import { formatDate, formatDateTime } from '@/lib/format';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';

/** Sinov uchun yuborilgan arizalar ro'yxatda ko'rsatilmaydi */
const EXCLUDED_NAMES = ['London', 'test'];

interface Filters {
  fio: string;
  phone_number: string;
  pinfl: string;
}
const EMPTY_FILTERS: Filters = { fio: '', phone_number: '', pinfl: '' };

const position = (app: VacancyApplication) => app.vacancy_info?.subtitle?.uz ?? '';

/** Vakansiyalarga kelgan arizalar */
export default function AppealsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [viewId, setViewId] = useState<number | null>(null);

  const { data, isFetching } = useQuery({
    queryKey: ['vacancies', 'applications', { page, limit, ...filters }],
    queryFn: () => vacancyApi.applications({ page, limit, ...filters }),
    placeholderData: keepPreviousData,
    select: (res) => ({
      items: (res.data?.applications ?? []).filter((a) => !EXCLUDED_NAMES.includes(a.firstname)),
      total: res.data?.count ?? 0,
    }),
  });
  const applications = data?.items ?? [];

  const apply = () => {
    setFilters(draft);
    setPage(1);
  };

  const exportExcel = async () => {
    // Kutubxona faqat kerak bo'lganda yuklanadi
    const XLSX = await import('xlsx');
    const rows = applications.map((app, i) => ({
      'T/R': i + 1,
      Ism: app.firstname,
      Familiya: app.lastname,
      PINFL: app.pinfl ?? '',
      'Otasining ismi': app.fathername,
      'Tug‘ilgan sana': app.birth_date,
      Lavozim: position(app),
      Telefon: app.phone_number,
      Email: app.email ?? '',
      'Yaratilgan sana': formatDateTime(app.created_at),
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [5, 15, 15, 16, 18, 14, 25, 16, 25, 18].map((wch) => ({ wch }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Murojaatlar');
    XLSX.writeFile(wb, `Murojaatlar_${formatDate(new Date(), 'DD-MM-YYYY')}.xlsx`);
  };

  return (
    <>
      <AdminPageHeader
        title="Murojaatlar"
        subtitle="Vakansiyalarga yuborilgan arizalar"
        actions={
          <Button icon={<FileSpreadsheet className="size-4" />} onClick={exportExcel} disabled={!applications.length}>
            Excel yuklash
          </Button>
        }
      />

      <AdminCard className="mb-4 p-4">
        <div className="flex flex-wrap gap-2">
          <Input placeholder="F.I.Sh." value={draft.fio} onChange={(e) => setDraft({ ...draft, fio: e.target.value })} onPressEnter={apply} className="!w-56" />
          <Input placeholder="Telefon" value={draft.phone_number} onChange={(e) => setDraft({ ...draft, phone_number: e.target.value })} onPressEnter={apply} className="!w-44" />
          <Input placeholder="PINFL" value={draft.pinfl} onChange={(e) => setDraft({ ...draft, pinfl: e.target.value })} onPressEnter={apply} className="!w-44" />
          <Button type="primary" icon={<Search className="size-4" />} onClick={apply}>
            Qidirish
          </Button>
          <Button
            icon={<Eraser className="size-4" />}
            onClick={() => {
              setDraft(EMPTY_FILTERS);
              setFilters(EMPTY_FILTERS);
              setPage(1);
            }}
          >
            Tozalash
          </Button>
        </div>
      </AdminCard>

      <AdminCard>
        <Table<VacancyApplication>
          rowKey="id"
          loading={isFetching}
          dataSource={applications}
          scroll={{ x: 1300 }}
          pagination={{
            current: page,
            pageSize: limit,
            total: data?.total,
            showSizeChanger: true,
            pageSizeOptions: [10, 25, 50, 100],
            onChange: (p, size) => {
              setPage(size !== limit ? 1 : p);
              setLimit(size);
            },
          }}
          columns={[
            { title: 'T/R', width: 60, render: (_, __, i) => (page - 1) * limit + i + 1 },
            { title: 'Ism', dataIndex: 'firstname' },
            { title: 'Familiya', dataIndex: 'lastname' },
            { title: 'PINFL', dataIndex: 'pinfl', width: 150 },
            { title: 'Otasining ismi', dataIndex: 'fathername' },
            { title: 'Tug‘ilgan sana', dataIndex: 'birth_date', width: 130 },
            { title: 'Lavozim', ellipsis: true, render: (_, a) => position(a) },
            { title: 'Telefon', dataIndex: 'phone_number', width: 140 },
            { title: 'Email', dataIndex: 'email', ellipsis: true },
            {
              title: 'Resume',
              width: 100,
              render: (_, a) =>
                a.file_url ? (
                  <a href={a.file_url} target="_blank" rel="noopener noreferrer" download={!a.file_url.toLowerCase().includes('.pdf')}>
                    <Button size="small" icon={<Download className="size-3.5" />}>
                      Yuklash
                    </Button>
                  </a>
                ) : null,
            },
            { title: 'Yaratilgan sana', width: 150, render: (_, a) => formatDateTime(a.created_at) },
            { title: '', width: 56, fixed: 'right', render: (_, a) => <Button type="text" icon={<Eye className="size-4" />} onClick={() => setViewId(a.id)} /> },
          ]}
        />
      </AdminCard>

      <ApplicationDrawer id={viewId} onClose={() => setViewId(null)} />
    </>
  );
}

function ApplicationDrawer({ id, onClose }: { id: number | null; onClose: () => void }) {
  const { data: app, isLoading } = useQuery({
    queryKey: ['vacancies', 'application', id],
    queryFn: () => vacancyApi.applicationById(id!),
    select: (res) => res.data,
    enabled: !!id,
  });

  return (
    <Drawer open={!!id} onClose={onClose} size={520} title="Ariza tafsilotlari">
      {isLoading && <Skeleton active />}
      {app && (
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="F.I.Sh.">
            {app.lastname} {app.firstname} {app.fathername}
          </Descriptions.Item>
          <Descriptions.Item label="Tug‘ilgan sana">{app.birth_date}</Descriptions.Item>
          <Descriptions.Item label="PINFL">{app.pinfl}</Descriptions.Item>
          <Descriptions.Item label="Telefon">{app.phone_number}</Descriptions.Item>
          <Descriptions.Item label="Email">{app.email || '—'}</Descriptions.Item>
          <Descriptions.Item label="Lavozim">{position(app) || '—'}</Descriptions.Item>
          <Descriptions.Item label="Vakansiya ID">{app.vacancy_id}</Descriptions.Item>
          <Descriptions.Item label="Rezyume">
            {app.file_url ? (
              <a href={app.file_url} target="_blank" rel="noopener noreferrer">
                Faylni ochish
              </a>
            ) : (
              '—'
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Yuborilgan">{formatDateTime(app.created_at)}</Descriptions.Item>
        </Descriptions>
      )}
    </Drawer>
  );
}
