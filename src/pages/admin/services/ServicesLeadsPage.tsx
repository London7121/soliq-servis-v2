import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Button, Descriptions, Drawer, Input, Select, Skeleton, Table, Tag } from 'antd';
import { Eraser, Eye, Save } from 'lucide-react';
import { servicesApi, type Lead, type LeadStatus } from '@/api/services.api';
import { servicesKeys, useServiceLeads } from '@/queries/services.queries';
import { formatDateTime } from '@/lib/format';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';
import { ServiceSelect } from './ServiceSelect';

const STATUS: Record<LeadStatus, { label: string; color: string }> = {
  new: { label: 'Yangi', color: 'blue' },
  in_progress: { label: 'Jarayonda', color: 'gold' },
  done: { label: 'Bajarilgan', color: 'green' },
  rejected: { label: 'Rad etilgan', color: 'red' },
};
const STATUS_OPTIONS = (Object.keys(STATUS) as LeadStatus[]).map((value) => ({ value, label: STATUS[value].label }));

export default function ServicesLeadsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [serviceId, setServiceId] = useState<number>();
  const [status, setStatus] = useState<LeadStatus>();
  const [viewId, setViewId] = useState<number | null>(null);

  const { data, isFetching } = useServiceLeads({ page, limit, service_id: serviceId, status });

  return (
    <>
      <AdminPageHeader
        title="Murojaatlar (Leads)"
        actions={
          <>
            <ServiceSelect
              value={serviceId}
              onChange={(id) => {
                setServiceId(id);
                setPage(1);
              }}
            />
            <Select
              allowClear
              placeholder="Barchasi"
              value={status}
              onChange={(v) => {
                setStatus(v);
                setPage(1);
              }}
              options={STATUS_OPTIONS}
              className="!w-44"
            />
            <Button
              icon={<Eraser className="size-4" />}
              onClick={() => {
                setServiceId(undefined);
                setStatus(undefined);
                setPage(1);
              }}
            >
              Tozalash
            </Button>
          </>
        }
      />
      <AdminCard>
        <Table<Lead>
          rowKey="id"
          loading={isFetching}
          dataSource={data?.leads}
          scroll={{ x: 900 }}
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
            { title: 'ID', dataIndex: 'id', width: 70 },
            { title: 'Xizmat', dataIndex: 'service_name_uz', render: (v: string) => <b>{v}</b> },
            { title: 'Telefon', dataIndex: 'phone_number', width: 160, render: (v: string) => <a href={`tel:${v}`}>{v}</a> },
            { title: 'Holati', dataIndex: 'status', width: 130, render: (v: LeadStatus) => <Tag color={STATUS[v]?.color}>{STATUS[v]?.label ?? v}</Tag> },
            { title: 'Izoh', dataIndex: 'note', ellipsis: true },
            { title: 'Sana', width: 150, render: (_, l) => formatDateTime(l.created_at) },
            {
              title: '',
              width: 60,
              render: (_, l) => <Button type="text" icon={<Eye className="size-4" />} onClick={() => setViewId(l.id)} />,
            },
          ]}
        />
      </AdminCard>
      <LeadDrawer id={viewId} onClose={() => setViewId(null)} />
    </>
  );
}

function LeadDrawer({ id, onClose }: { id: number | null; onClose: () => void }) {
  const { message } = App.useApp();
  const qc = useQueryClient();
  const { data: lead, isLoading } = useQuery({
    queryKey: [...servicesKeys.all, 'lead', id],
    queryFn: () => servicesApi.adminLeadById(id!),
    select: (res) => res.data,
    enabled: !!id,
  });

  const [status, setStatus] = useState<LeadStatus>();
  const [note, setNote] = useState('');
  useEffect(() => {
    setStatus(lead?.status);
    setNote(lead?.note ?? '');
  }, [lead]);

  const save = useMutation({
    mutationFn: () => servicesApi.adminUpdateLeadStatus(id!, { status: status!, note }),
    onSuccess: () => {
      message.success('Status muvaffaqiyatli yangilandi');
      void qc.invalidateQueries({ queryKey: servicesKeys.all });
    },
    onError: () => message.error('Statusni yangilashda xatolik yuz berdi'),
  });

  return (
    <Drawer open={!!id} onClose={onClose} size={520} title="Murojaat tafsilotlari">
      {isLoading && <Skeleton active />}
      {lead && (
        <div className="space-y-6">
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="ID">{lead.id}</Descriptions.Item>
            <Descriptions.Item label="Xizmat">{lead.service_name_uz}</Descriptions.Item>
            <Descriptions.Item label="Telefon">
              <a href={`tel:${lead.phone_number}`}>{lead.phone_number}</a>
            </Descriptions.Item>
            <Descriptions.Item label="Holati">
              <Tag color={STATUS[lead.status]?.color}>{STATUS[lead.status]?.label}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Til">{lead.lang}</Descriptions.Item>
            <Descriptions.Item label="IP">{lead.ip}</Descriptions.Item>
            <Descriptions.Item label="Brauzer">
              <span className="text-xs break-all">{lead.user_agent}</span>
            </Descriptions.Item>
            <Descriptions.Item label="Yaratilgan">{formatDateTime(lead.created_at)}</Descriptions.Item>
            <Descriptions.Item label="Yangilangan">{formatDateTime(lead.updated_at)}</Descriptions.Item>
          </Descriptions>

          <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <p className="font-semibold">Statusni o‘zgartirish</p>
            <Select value={status} onChange={setStatus} options={STATUS_OPTIONS} className="w-full" />
            <Input.TextArea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Izoh" />
            <Button type="primary" icon={<Save className="size-4" />} loading={save.isPending} disabled={!status} onClick={() => save.mutate()}>
              Saqlash
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
