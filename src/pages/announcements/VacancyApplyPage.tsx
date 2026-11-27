import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useMutation } from '@tanstack/react-query';
import { App, Button, DatePicker, Form, Input, Progress, Upload } from 'antd';
import { Download, FileCheck2, Paperclip, Send } from 'lucide-react';
import type { Dayjs } from 'dayjs';
import { PageHero } from '@/components/ui/PageHero';
import { vacancyApi } from '@/api/vacancy.api';
import { filesApi } from '@/api/files.api';
import { getErrorMessage } from '@/api/client';
import { useLanguageStore } from '@/stores/language.store';
import { digitsOnly, eventValue, maskUzPhone, UZ_PHONE_PATTERN } from '@/lib/masks';
import type { I18nText } from '@/lib/announcement';
import { isDemoId } from '@/config/demo';

interface FormValues {
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate: Dayjs;
  phone: string;
  pinfl: string;
}

const DEFAULT_TITLE: I18nText = { uz: 'Lavozim', ru: 'Должность', en: 'Position' };
const SAMPLE_URL = '/assets/pdf/Malumotnoma(27).docx';

export default function VacancyApplyPage() {
  const { t } = useTranslation();
  const lang = useLanguageStore((s) => s.lang);
  const { id } = useParams();
  const { state } = useLocation() as { state?: { subtitle?: I18nText } };
  const navigate = useNavigate();
  const { message, modal } = App.useApp();
  const [form] = Form.useForm<FormValues>();

  const vacancyId = Number(id);
  // Lavozim nomi e'lonlar sahifasidan state orqali keladi
  const vacancyTitle = state?.subtitle ?? readSavedTitle() ?? DEFAULT_TITLE;

  const [file, setFile] = useState<{ name: string; url: string } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);

  const upload = async (picked: File) => {
    try {
      setProgress(0);
      // Demo e'lon: fayl serverga yuklanmaydi
      if (isDemoId(vacancyId)) {
        setProgress(100);
        setFile({ name: picked.name, url: 'demo://resume' });
        message.success(picked.name);
        return;
      }
      const res = await filesApi.uploadResume(picked, setProgress);
      setFile({ name: picked.name, url: res?.data?.url ?? '' });
      message.success(picked.name);
    } catch (error) {
      setFile(null);
      message.error(error instanceof Error && !('isAxiosError' in error) ? error.message : t('UI.FILE_UPLOAD_FAILED'));
    } finally {
      setProgress(null);
    }
  };

  const apply = useMutation({
    mutationFn: (values: FormValues) =>
      // Demo e'lon: ariza serverga yuborilmaydi, muvaffaqiyat faqat ko'rsatiladi
      isDemoId(vacancyId)
        ? new Promise((resolve) => setTimeout(resolve, 700))
        : vacancyApi.apply({
        firstname: values.firstName,
        lastname: values.lastName,
        fathername: values.middleName ?? '',
        birth_date: values.birthDate.format('YYYY-MM-DD'),
        phone_number: values.phone,
        pinfl: values.pinfl,
        file_url: file?.url ?? '',
        vacancy_id: vacancyId,
        info: { vacancy_title: vacancyTitle[lang], pinfl: values.pinfl },
      }),
    onSuccess: () => {
      message.success(t('UI.APPLICATION_SENT'));
      form.resetFields();
      setFile(null);
      setTimeout(() => navigate('/announcements'), 2000);
    },
    onError: (error) => message.error(`${t('UI.APPLY_FAILED')}: ${getErrorMessage(error)}`),
  });

  const onFinish = (values: FormValues) => {
    if (!file?.url) {
      message.warning(t('UI.UPLOAD_RESUME'));
      return;
    }
    modal.confirm({
      title: t('UI.CONFIRM'),
      content: t('UI.CONSENT'),
      okText: t('UI.AGREE'),
      cancelText: t('UI.CANCEL'),
      onOk: () => apply.mutateAsync(values),
    });
  };

  return (
    <>
      <PageHero
        title={vacancyTitle[lang]}
        subtitle={t('VACANCY_APPLY.TITLE')}
        breadcrumbs={[{ label: t('NAV.ANNOUNCEMENTS'), to: '/announcements' }, { label: t('VACANCY_APPLY.TITLE') }]}
      />

      <section className="container-page mt-10 max-w-4xl">
        <Form form={form} layout="vertical" size="large" onFinish={onFinish} requiredMark className="card p-6 md:p-8">
          <div className="grid gap-x-5 md:grid-cols-2">
            <Form.Item name="firstName" label={t('VACANCY_APPLY.NAME')} rules={[{ required: true, message: t('VACANCY_APPLY.VALIDATION.REQUIRED') }]}>
              <Input autoComplete="given-name" />
            </Form.Item>
            <Form.Item name="lastName" label={t('VACANCY_APPLY.SURNAME')} rules={[{ required: true, message: t('VACANCY_APPLY.VALIDATION.REQUIRED') }]}>
              <Input autoComplete="family-name" />
            </Form.Item>
            <Form.Item name="middleName" label={t('VACANCY_APPLY.MIDNAME')}>
              <Input autoComplete="additional-name" />
            </Form.Item>
            <Form.Item name="birthDate" label={t('VACANCY_APPLY.BIRTHDATE')} rules={[{ required: true, message: t('VACANCY_APPLY.VALIDATION.REQUIRED') }]}>
              <DatePicker className="w-full" format="DD.MM.YYYY" />
            </Form.Item>
            <Form.Item
              name="phone"
              label={t('VACANCY_APPLY.PHONE')}
              getValueFromEvent={eventValue(maskUzPhone)}
              rules={[
                { required: true, message: t('VACANCY_APPLY.VALIDATION.REQUIRED') },
                { pattern: UZ_PHONE_PATTERN, message: '90 123-45-67' },
              ]}
            >
              <Input addonBefore="+998" inputMode="numeric" placeholder="90 123-45-67" autoComplete="off" />
            </Form.Item>
            <Form.Item
              name="pinfl"
              label={t('VACANCY_APPLY.PINFL')}
              getValueFromEvent={eventValue((v) => digitsOnly(v, 14))}
              rules={[
                { required: true, message: t('VACANCY_APPLY.VALIDATION.REQUIRED') },
                { pattern: /^\d{14}$/, message: '14 ta raqam' },
              ]}
            >
              <Input inputMode="numeric" maxLength={14} autoComplete="off" />
            </Form.Item>
          </div>

          <div className="mb-6">
            <p className="mb-2 font-medium">{t('VACANCY_APPLY.RESUME')}</p>
            <div className="flex flex-col gap-3 rounded-xl border-2 border-dashed border-line p-4 sm:flex-row sm:items-center">
              <span className="flex flex-1 items-center gap-2 truncate text-sm">
                {file ? <FileCheck2 className="size-5 text-firuza-500" /> : <Paperclip className="size-5 text-muted" />}
                <span className={file ? 'font-medium' : 'text-muted'}>{file?.name ?? t('VACANCY_APPLY.NO_FILE')}</span>
              </span>
              <div className="flex gap-2">
                <a href={SAMPLE_URL} download="malumotnoma-namunasi.docx">
                  <Button icon={<Download className="size-4" />}>{t('VACANCY_APPLY.SAMPLE')}</Button>
                </a>
                <Upload
                  accept=".pdf,.doc,.docx"
                  showUploadList={false}
                  beforeUpload={(picked) => {
                    void upload(picked);
                    return false; // yuklashni o'zimiz bajaramiz
                  }}
                >
                  <Button type="primary" icon={<Paperclip className="size-4" />}>
                    {t('VACANCY_APPLY.ATTACH')}
                  </Button>
                </Upload>
              </div>
            </div>
            {progress !== null && <Progress percent={progress} size="small" className="!mt-2" />}
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            icon={<Send className="size-4" />}
            loading={apply.isPending || progress !== null}
            className="w-full sm:w-auto"
          >
            {t('VACANCY_APPLY.SUBMIT')}
          </Button>
        </Form>
      </section>
    </>
  );
}

function readSavedTitle(): I18nText | null {
  try {
    const saved = sessionStorage.getItem('selectedVacancyTitle');
    return saved ? (JSON.parse(saved) as I18nText) : null;
  } catch {
    return null;
  }
}
