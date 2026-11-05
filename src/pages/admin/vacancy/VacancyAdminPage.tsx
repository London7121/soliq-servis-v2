import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, Input, Modal, Switch, Table, Tooltip } from 'antd';
import { Pencil, Plus } from 'lucide-react';
import { vacancyApi, type Vacancy } from '@/api/vacancy.api';
import { getErrorMessage } from '@/api/client';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';

interface FormValues {
  title: string;
  description: string;
  /** `info` maydoni JSON matn ko'rinishida tahrirlanadi (e'lon tafsilotlari, ko'p tilli) */
  infoText: string;
}

/**
 * E'lonlar va vakansiyalar. Yaratish ham, tahrirlash ham /admin/vacancy/create orqali
 * (tahrirlashda id bilan) — eski versiyadagidek.
 */
export default function VacancyAdminPage() {
  const { message, modal } = App.useApp();
  const qc = useQueryClient();
  const [form] = Form.useForm<FormValues>();
  const [editing, setEditing] = useState<Vacancy | null | undefined>(undefined); // undefined — oyna yopiq

  const { data: vacancies = [], isFetching } = useQuery({
    queryKey: ['vacancies', 'admin'],
    queryFn: () => vacancyApi.adminList({ page: 1, limit: 100 }),
    select: (res) => res.data?.vacancies ?? [],
  });
  const refresh = () => qc.invalidateQueries({ queryKey: ['vacancies'] });

  const save = useMutation({
    mutationFn: (payload: Vacancy) => vacancyApi.adminCreate(payload),
    onSuccess: (_, payload) => {
      message.success(payload.id ? 'Vakansiya yangilandi' : 'Vakansiya yaratildi');
      setEditing(undefined);
      void refresh();
    },
    onError: (e, payload) => message.error(`${payload.id ? 'Yangilashda' : 'Yaratishda'} xatolik: ${getErrorMessage(e)}`),
  });

  const toggle = useMutation({
    mutationFn: (v: Vacancy) => vacancyApi.adminSetPublic(v.id!, !v.is_public),
    onSuccess: (_, v) => {
      message.success(`E’lon ${!v.is_public ? 'faol qilindi' : 'yashirildi'}`);
      void refresh();
    },
    onError: () => message.error('E’lon statusini o‘zgartirishda xatolik yuz berdi'),
  });

  const open = (v: Vacancy | null) => {
    setEditing(v);
    form.setFieldsValue({
      title: v?.title ?? '',
      description: v?.description ?? '',
      infoText: v?.info ? JSON.stringify(v.info, null, 2) : '',
    });
  };

  const onFinish = ({ title, description, infoText }: FormValues) => {
    save.mutate({
      ...(editing ?? {}),
      title,
      description,
      is_public: editing?.is_public ?? true,
      info: infoText ? JSON.parse(infoText) : null,
    });
  };

  return (
    <>
      <AdminPageHeader
        title="E’lonlar"
        actions={
          <Button type="primary" icon={<Plus className="size-4" />} onClick={() => open(null)}>
            Qo‘shish
          </Button>
        }
      />
      <AdminCard>
        <Table<Vacancy>
          rowKey="id"
          loading={isFetching}
          dataSource={vacancies}
          scroll={{ x: 800 }}
          columns={[
            { title: 'ID', dataIndex: 'id', width: 70 },
            { title: 'Sarlavha', dataIndex: 'title', render: (v: string) => <b>{v}</b> },
            { title: 'Ma’lumot', dataIndex: 'description', ellipsis: true },
            {
              title: 'Holati',
              width: 110,
              render: (_, v) => (
                <Switch
                  checked={v.is_public}
                  checkedChildren="Faol"
                  unCheckedChildren="Yashirin"
                  loading={toggle.isPending && toggle.variables?.id === v.id}
                  onChange={() =>
                    modal.confirm({
                      title: `${v.is_public ? 'Faolsizlantirish' : 'Faollashtirish'}ni xohlaysizmi?`,
                      onOk: () => toggle.mutateAsync(v),
                    })
                  }
                />
              ),
            },
            {
              title: 'Amallar',
              width: 80,
              render: (_, v) => (
                <Tooltip title="Tahrirlash">
                  <Button type="text" icon={<Pencil className="size-4" />} onClick={() => open(v)} />
                </Tooltip>
              ),
            },
          ]}
        />
      </AdminCard>

      <Modal
        open={editing !== undefined}
        onCancel={() => setEditing(undefined)}
        title={editing ? 'E’lonni tahrirlash' : 'Yangi e’lon'}
        okText="Saqlash"
        cancelText="Bekor qilish"
        confirmLoading={save.isPending}
        onOk={() => form.submit()}
        width={760}
        destroyOnHidden
      >
        <Form form={form} layout="vertical" onFinish={onFinish} className="pt-2">
          <Form.Item name="title" label="Sarlavha" rules={[{ required: true, message: 'Sarlavhani kiriting' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Ma’lumot">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item
            name="infoText"
            label="Info (JSON)"
            rules={[
              {
                validator: (_, value: string) => {
                  if (!value) return Promise.resolve();
                  try {
                    JSON.parse(value);
                    return Promise.resolve();
                  } catch {
                    return Promise.reject(new Error('JSON format xato'));
                  }
                },
              },
            ]}
          >
            <Input.TextArea rows={14} className="font-mono !text-xs" spellCheck={false} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
