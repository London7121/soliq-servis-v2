import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App, Button, Form, Input, Skeleton, Switch, Tabs, Upload } from 'antd';
import { ImagePlus, Save } from 'lucide-react';
import { newsApi, type NewsFormValues } from '@/api/news.api';
import { getErrorMessage } from '@/api/client';
import { AdminCard, AdminPageHeader } from '../AdminPageHeader';

type Values = Omit<NewsFormValues, 'id' | 'image'>;
const LANGS = [
  { code: 'uz', label: 'O‘zbekcha' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
] as const;

/** Yangilik yaratish (/admin/news-list/new) va tahrirlash (/admin/news-edit/:id) */
export default function NewsEditPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const newsId = id ? Number(id) : undefined;
  const isEdit = !!newsId;
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { message } = App.useApp();
  const [form] = Form.useForm<Values>();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>();

  const { data: existing, isLoading } = useQuery({
    queryKey: ['news', 'item', newsId],
    queryFn: () => newsApi.adminGetById(newsId!),
    enabled: isEdit,
  });

  useEffect(() => {
    if (existing) {
      form.setFieldsValue({
        title_uz: existing.title_uz ?? '',
        title_ru: existing.title_ru ?? '',
        title_en: existing.title_en ?? '',
        body_uz: existing.body_uz ?? '',
        body_ru: existing.body_ru ?? '',
        body_en: existing.body_en ?? '',
        is_public: existing.is_public ?? true,
      });
      setPreview(existing.image_uz || existing.image_ru || existing.image_en);
    }
  }, [existing, form]);

  // Tanlangan rasmni ko'rsatish
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const save = useMutation({
    mutationFn: (values: Values) => newsApi.save({ ...values, id: newsId, image: file }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['news'] });
      message.success('Saqlandi');
      navigate('/admin/news-list');
    },
    onError: (e) => message.error(getErrorMessage(e)),
  });

  if (isEdit && isLoading) return <Skeleton active paragraph={{ rows: 10 }} />;

  return (
    <>
      <AdminPageHeader title={isEdit ? t('NEWS.EDIT.TITLE_EDIT') : t('NEWS.EDIT.TITLE_NEW')} />
      <Form form={form} layout="vertical" size="large" initialValues={{ is_public: true }} onFinish={(v) => save.mutate(v)}>
        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <AdminCard className="p-6">
            <Tabs
              items={LANGS.map(({ code, label }) => ({
                key: code,
                label,
                forceRender: true, // barcha tillar maydonlari validatsiyadan o'tishi uchun
                children: (
                  <>
                    <Form.Item
                      name={`title_${code}`}
                      label={t(`NEWS.EDIT.TITLE_${code.toUpperCase()}`)}
                      rules={[
                        { required: true, message: t('NEWS.EDIT.TITLE_REQUIRED') },
                        { min: 3, message: t('NEWS.EDIT.TITLE_MIN') },
                      ]}
                    >
                      <Input showCount maxLength={200} />
                    </Form.Item>
                    <Form.Item
                      name={`body_${code}`}
                      label={t(`NEWS.EDIT.BODY_${code.toUpperCase()}`)}
                      rules={[
                        { required: true, message: t('NEWS.EDIT.BODY_REQUIRED') },
                        { min: 10, message: t('NEWS.EDIT.BODY_MIN') },
                      ]}
                    >
                      <Input.TextArea rows={10} showCount />
                    </Form.Item>
                  </>
                ),
              }))}
            />
          </AdminCard>

          <div className="space-y-6">
            <AdminCard className="p-6">
              <p className="mb-3 font-semibold">{t('NEWS.EDIT.FILE')}</p>
              <Upload.Dragger
                accept="image/*"
                showUploadList={false}
                beforeUpload={(f) => {
                  setFile(f);
                  return false;
                }}
              >
                {preview ? (
                  <img src={preview} alt="" className="mx-auto max-h-48 rounded-lg object-contain" />
                ) : (
                  <div className="py-6 text-slate-500">
                    <ImagePlus className="mx-auto mb-2 size-8" />
                    {t('NEWS.EDIT.CHOOSE_FILE')}
                  </div>
                )}
              </Upload.Dragger>
              <p className="mt-2 truncate text-xs text-slate-500">{file?.name ?? t('NEWS.EDIT.NO_FILE')}</p>
            </AdminCard>

            <AdminCard className="space-y-4 p-6">
              <Form.Item name="is_public" label={t('COMMON.STATUS')} valuePropName="checked" className="!mb-0">
                <Switch checkedChildren={t('COMMON.ACTIVE')} unCheckedChildren={t('COMMON.BLOCKED')} />
              </Form.Item>
              <div className="flex gap-2">
                <Button onClick={() => navigate('/admin/news-list')} block>
                  {t('COMMON.CANCEL')}
                </Button>
                <Button type="primary" htmlType="submit" loading={save.isPending} icon={<Save className="size-4" />} block>
                  {t('COMMON.SAVE')}
                </Button>
              </div>
            </AdminCard>
          </div>
        </div>
      </Form>
    </>
  );
}
