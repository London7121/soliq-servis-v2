import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, Input, Switch, Upload } from 'antd';
import { ImagePlus, Save } from 'lucide-react';
import { adsApi } from '@/api/ads.api';
import { filesApi } from '@/api/files.api';
import { getErrorMessage } from '@/api/client';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';

interface Values {
  url: string;
  is_public: boolean;
}

/**
 * Reklama banneri: havola (bosilganda ochiladi) va rasm.
 * Rasm avval /admin/file/upload orqali CDN'ga yuklanadi, keyin uning manzili saqlanadi.
 * Tahrirlashda shu endpoint id bilan chaqiriladi (CreateOrUpdateAdRequest).
 */
export default function AdsEditPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const adId = id ? Number(id) : undefined;
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { message } = App.useApp();
  const [form] = Form.useForm<Values>();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>();
  const [existingImage, setExistingImage] = useState<string>();

  // Admin API'da bitta reklamani olish endpoint'i yo'q — ro'yxatdan topamiz
  const { data: existing } = useQuery({
    queryKey: ['ads', 'admin', 'all'],
    queryFn: () => adsApi.adminList({ page: 1, limit: 500 }),
    enabled: !!adId,
    select: (res) => res.items.find((a) => a.id === adId),
  });

  useEffect(() => {
    if (!existing) return;
    form.setFieldsValue({ url: existing.url ?? existing.name ?? '', is_public: existing.is_public ?? true });
    const img = existing.image_uz || existing.image_ru || existing.image_en;
    setExistingImage(img);
    setPreview(img);
  }, [existing, form]);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const save = useMutation({
    mutationFn: async (values: Values) => {
      let image = existingImage;
      if (file) {
        const res = await filesApi.upload(file, 'ads');
        image = res.data?.url;
      }
      return adsApi.adminSave({
        ...(adId && { id: adId }),
        url: values.url,
        is_public: values.is_public,
        image_uz: image,
        image_ru: image,
        image_en: image,
      });
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['ads'] });
      message.success('Saqlandi');
      navigate('/admin/ads');
    },
    onError: (e) => message.error(getErrorMessage(e)),
  });

  return (
    <>
      <AdminPageHeader title={adId ? t('ADS.EDIT.TITLE_EDIT') : t('ADS.EDIT.TITLE_NEW')} subtitle={adId ? t('ADS.EDIT.STATE_EDIT') : t('ADS.EDIT.STATE_NEW')} />
      <Form form={form} layout="vertical" size="large" initialValues={{ is_public: true }} onFinish={(v) => save.mutate(v)} className="max-w-3xl">
        <AdminCard className="space-y-2 p-6">
          <Form.Item name="url" label={`${t('ADS.EDIT.NAME')} (havola)`} rules={[{ required: true, min: 2, message: t('ADS.EDIT.NAME_ERROR') }]}>
            <Input placeholder="https://..." />
          </Form.Item>

          <Form.Item label={t('ADS.EDIT.FILE')} extra={t('ADS.EDIT.HINT')}>
            <Upload.Dragger
              accept="image/*"
              showUploadList={false}
              beforeUpload={(f) => {
                setFile(f);
                return false;
              }}
            >
              {preview ? (
                <img src={preview} alt="" className="mx-auto max-h-56 rounded-lg object-contain" />
              ) : (
                <div className="py-8 text-slate-500">
                  <ImagePlus className="mx-auto mb-2 size-8" />
                  {t('ADS.EDIT.CHOOSE_FILE')}
                  <p className="text-xs">{t('ADS.EDIT.PREVIEW_EMPTY')}</p>
                </div>
              )}
            </Upload.Dragger>
          </Form.Item>

          <Form.Item name="is_public" label={t('COMMON.STATUS')} valuePropName="checked">
            <Switch checkedChildren={t('COMMON.ACTIVE')} unCheckedChildren={t('COMMON.BLOCKED')} />
          </Form.Item>

          <div className="flex justify-end gap-2 pt-2">
            <Button onClick={() => navigate('/admin/ads')}>{t('COMMON.CANCEL')}</Button>
            <Button type="primary" htmlType="submit" loading={save.isPending} icon={<Save className="size-4" />}>
              {t('COMMON.SAVE')}
            </Button>
          </div>
        </AdminCard>
      </Form>
    </>
  );
}
