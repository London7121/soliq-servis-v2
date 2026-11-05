import { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { App, Button, Drawer, Form, Input, InputNumber, Select, Switch, Tabs, Upload } from 'antd';
import { ImagePlus, Save } from 'lucide-react';
import { servicesApi, type SaveServicePayload, type ServiceItem } from '@/api/services.api';
import { getErrorMessage } from '@/api/client';
import { useInvalidateServices } from '@/queries/services.queries';

type Values = Omit<SaveServicePayload, 'id' | 'image' | 'contact_phone'> & { phone: string };

const LANGS = [
  { code: 'uz', label: 'O‘zbekcha' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
] as const;

const TEXT_FIELDS = [
  { key: 'name', label: 'Nomi', rows: 0 },
  { key: 'description', label: 'Tavsif', rows: 4 },
  { key: 'advantages', label: 'Afzalliklar (har biri yangi qatordan)', rows: 4 },
  { key: 'audience', label: 'Kimlar uchun', rows: 2 },
  { key: 'requirements', label: 'Kerakli hujjatlar / talablar', rows: 3 },
  { key: 'price', label: 'Narx / tarif', rows: 0 },
] as const;

/**
 * Yangi bo'sh xizmat. EN maydonlari backend talabiga ko'ra "." bilan to'ldiriladi
 * (eski versiyadagidek) — keyinchalik tarjima bilan almashtiriladi.
 */
const EMPTY: Partial<Values> = {
  name_en: '.',
  description_en: '.',
  advantages_en: '.',
  audience_en: '.',
  requirements_en: '.',
  price_en: '.',
  is_public: true,
  position: 0,
};

/** "+998901234567" → "901234567" */
const localPhone = (phone?: string) => (phone ?? '').replace(/\D/g, '').replace(/^998/, '').slice(0, 9);

export function ServiceFormDrawer({ open, item, onClose }: { open: boolean; item: ServiceItem | null; onClose: () => void }) {
  const { message } = App.useApp();
  const invalidate = useInvalidateServices();
  const [form] = Form.useForm<Values>();
  const [image, setImage] = useState('');
  const [uploading, setUploading] = useState(false);
  const isEdit = !!item;

  useEffect(() => {
    if (!open) return;
    form.resetFields();
    if (item) {
      form.setFieldsValue({ ...item, phone: localPhone(item.contact_phone) });
      setImage(item.image ?? '');
    } else {
      form.setFieldsValue(EMPTY);
      setImage('');
    }
  }, [open, item, form]);

  const save = useMutation({
    mutationFn: ({ phone, ...values }: Values) =>
      servicesApi.adminSave({
        ...(EMPTY as Values),
        ...values,
        id: item?.id ?? 0,
        image,
        contact_phone: phone ? `+998${phone}` : '',
      } as SaveServicePayload),
    onSuccess: () => {
      message.success(isEdit ? 'Yangilandi' : 'Yaratildi');
      void invalidate();
      onClose();
    },
    onError: (e) => message.error(`Saqlashda xatolik: ${getErrorMessage(e)}`),
  });

  const upload = async (file: File) => {
    setUploading(true);
    try {
      const res = await servicesApi.adminUploadImage(file);
      setImage(res.data.url);
      message.success('Rasm muvaffaqiyatli yuklandi');
    } catch (e) {
      message.error(`Rasm yuklashda xatolik: ${getErrorMessage(e)}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      size={760}
      title={isEdit ? 'Xizmatni tahrirlash' : 'Yangi xizmat'}
      destroyOnHidden
      extra={
        <Button type="primary" icon={<Save className="size-4" />} loading={save.isPending} onClick={() => form.submit()}>
          Saqlash
        </Button>
      }
    >
      <Form form={form} layout="vertical" onFinish={(v) => save.mutate(v)}>
        <div className="mb-4 grid gap-4 sm:grid-cols-[160px_1fr]">
          <Upload.Dragger
            accept="image/*"
            showUploadList={false}
            disabled={uploading}
            beforeUpload={(f) => {
              void upload(f);
              return false;
            }}
            className="[&_.ant-upload-btn]:!p-2"
          >
            {image ? (
              <img src={image} alt="" className="mx-auto size-32 rounded-lg object-cover" />
            ) : (
              <div className="py-6 text-xs text-slate-500">
                <ImagePlus className="mx-auto mb-1 size-6" />
                {uploading ? 'Yuklanmoqda...' : 'Rasm'}
              </div>
            )}
          </Upload.Dragger>
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Form.Item name="kind" label="Turi" rules={[{ required: true, message: 'Turini tanlang' }]}>
              <Select
                options={[
                  { label: 'Bepul', value: 'free' },
                  { label: 'Pullik', value: 'paid' },
                ]}
              />
            </Form.Item>
            <Form.Item name="position" label="Tartib raqami">
              <InputNumber className="!w-full" min={0} />
            </Form.Item>
            <Form.Item name="is_public" label="Holati" valuePropName="checked">
              <Switch checkedChildren="Faol" unCheckedChildren="NoFaol" />
            </Form.Item>
          </div>
        </div>

        <Tabs
          items={LANGS.map(({ code, label }) => ({
            key: code,
            label,
            forceRender: true,
            children: TEXT_FIELDS.map(({ key, label: fieldLabel, rows }) => (
              <Form.Item
                key={key}
                name={`${key}_${code}`}
                label={`${fieldLabel} (${code.toUpperCase()})`}
                rules={key === 'name' && code === 'uz' ? [{ required: true, message: 'Nomi (UZ) maydonini to‘ldiring' }] : undefined}
              >
                {rows ? <Input.TextArea rows={rows} /> : <Input />}
              </Form.Item>
            )),
          }))}
        />

        <div className="grid gap-x-4 sm:grid-cols-2">
          <Form.Item name="contact_email" label="Email" rules={[{ type: 'email', message: 'Email noto‘g‘ri' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Telefon" getValueFromEvent={(e) => e.target.value.replace(/\D/g, '').slice(0, 9)}>
            <Input addonBefore="+998" inputMode="numeric" placeholder="901234567" />
          </Form.Item>
          <Form.Item name="ip_phone" label="IP telefon (ichki raqam)" getValueFromEvent={(e) => e.target.value.replace(/\D/g, '').slice(0, 5)}>
            <Input inputMode="numeric" />
          </Form.Item>
          <Form.Item name="procurement_url" label="Davlat xaridlari havolasi">
            <Input placeholder="https://..." />
          </Form.Item>
        </div>
      </Form>
    </Drawer>
  );
}
