import { useNavigate, useParams } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { App, Button, Form, Input, Select } from 'antd';
import { FilePenLine, Info, Send, X } from 'lucide-react';
import { SubPage } from '@/components/landing/SubPage';
import { surveyingApi } from '@/api/surveying.api';
import { getErrorMessage } from '@/api/client';
import { SURVEYING_SERVICES } from '@/data/surveying';
import { UZ_REGIONS } from '@/data/uz-regions';
import { digitsOnly, eventValue } from '@/lib/masks';
import { useTranslation } from 'react-i18next';
import { TransHtml } from '@/components/ui/TransHtml';

interface FormValues {
  services: number[];
  companyName: string;
  regionId: number;
  districtId: number;
  stir: string;
  mineName: string;
  productName: string;
  /** 9 ta raqam, +998 siz */
  phone: string;
}

const BACK = '/services/surveying/services';

export default function SurveyingApplyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { message } = App.useApp();
  const [form] = Form.useForm<FormValues>();
  const regionId = Form.useWatch('regionId', form);
  const districts = UZ_REGIONS.find((r) => r.id === regionId)?.districts ?? [];

  // URL'da xizmat id'si bo'lsa — oldindan tanlangan
  const preselected = SURVEYING_SERVICES.find((s) => s.id === Number(id));

  const apply = useMutation({
    mutationFn: (v: FormValues) => {
      const region = UZ_REGIONS.find((r) => r.id === v.regionId);
      return surveyingApi.apply({
        company_tin: v.stir,
        company_name: v.companyName,
        region: region?.name ?? '',
        district: region?.districts.find((d) => d.id === v.districtId)?.name ?? '',
        service_type: v.services,
        mine: v.mineName,
        product: v.productName,
        phone_number: `+998${v.phone}`,
      });
    },
    onSuccess: () => {
      message.success(t('SURVEY.APPLY.SUCCESS'), 4);
      setTimeout(() => navigate(BACK), 2000);
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });

  const minLen = (n: number, msg: string) => ({ min: n, message: msg });

  return (
    <SubPage backTo={BACK} backLabel={t('UI.BACK_SERVICES')} prefix={t('SURVEY.APPLY.TITLE_PREFIX')} accent={t('SURVEY.APPLY.TITLE_ACCENT')}>
      <div className="mx-auto max-w-4xl">
        <Form
          form={form}
          layout="vertical"
          size="large"
          initialValues={{ services: preselected ? [preselected.id] : [] }}
          onFinish={(v) => apply.mutate(v)}
          className="card p-6 md:p-8"
        >
          <div className="mb-6 flex items-center gap-4 border-b border-line pb-6">
            <span className="grid size-12 place-items-center rounded-xl bg-tilla-50 text-tilla-600 dark:bg-tilla-500/10">
              <FilePenLine className="size-6" />
            </span>
            <div>
              <p className="font-bold">{t('SURVEY.APPLY.FILL')}</p>
              <p className="text-sm text-muted">{t('SURVEY.APPLY.ALL_REQUIRED')}</p>
            </div>
          </div>

          <Form.Item name="services" label={t('SURVEY.APPLY.SERVICE_TYPE')} rules={[{ required: true, message: t('SURVEY.APPLY.SERVICE_TYPE_REQ') }]}>
            <Select
              mode="multiple"
              allowClear
              placeholder={t('SURVEY.APPLY.SERVICE_TYPES_PH')}
              showSearch={{ optionFilterProp: 'label' }}
              options={SURVEYING_SERVICES.map((s) => ({ value: s.id, label: s.title }))}
            />
          </Form.Item>

          <div className="grid gap-x-5 md:grid-cols-2">
            <Form.Item name="companyName" label={t('SURVEY.APPLY.COMPANY')} rules={[{ required: true, message: t('SURVEY.APPLY.COMPANY_REQ') }, minLen(3, t('SURVEY.APPLY.MIN3'))]}>
              <Input placeholder={t('SURVEY.APPLY.COMPANY_PH')} />
            </Form.Item>
            <Form.Item
              name="stir"
              label={t('SURVEY.APPLY.TIN')}
              getValueFromEvent={eventValue((v) => digitsOnly(v, 9))}
              rules={[
                { required: true, message: t('SURVEY.APPLY.TIN_REQ') },
                { pattern: /^\d{9}$/, message: t('SURVEY.APPLY.TIN_PATTERN') },
              ]}
            >
              <Input placeholder="123456789" inputMode="numeric" maxLength={9} />
            </Form.Item>
            <Form.Item name="regionId" label={t('SURVEY.APPLY.REGION')} rules={[{ required: true, message: t('SURVEY.APPLY.REGION_REQ') }]}>
              <Select
                allowClear
                showSearch={{ optionFilterProp: 'label' }}
                placeholder={t('SURVEY.APPLY.REGION_REQ')}
                options={UZ_REGIONS.map((r) => ({ value: r.id, label: r.name }))}
                onChange={() => form.setFieldValue('districtId', undefined)}
              />
            </Form.Item>
            <Form.Item
              name="districtId"
              label={t('SURVEY.APPLY.DISTRICT')}
              rules={[{ required: true, message: t('SURVEY.APPLY.DISTRICT_REQ') }]}
              extra={!regionId && t('SURVEY.APPLY.DISTRICT_HINT')}
            >
              <Select
                allowClear
                disabled={!regionId}
                showSearch={{ optionFilterProp: 'label' }}
                placeholder={t('SURVEY.APPLY.DISTRICT_PH')}
                options={districts.map((d) => ({ value: d.id, label: d.name }))}
              />
            </Form.Item>
            <Form.Item name="mineName" label={t('SURVEY.APPLY.MINE')} rules={[{ required: true, message: t('SURVEY.APPLY.MINE_REQ') }, minLen(2, t('SURVEY.APPLY.MINE_REQ'))]}>
              <Input placeholder={t('SURVEY.APPLY.MINE_PH')} />
            </Form.Item>
            <Form.Item name="productName" label={t('SURVEY.APPLY.PRODUCT')} rules={[{ required: true, message: t('SURVEY.APPLY.PRODUCT_REQ') }, minLen(2, t('SURVEY.APPLY.PRODUCT_REQ'))]}>
              <Input placeholder={t('SURVEY.APPLY.PRODUCT_PH')} />
            </Form.Item>
            <Form.Item
              name="phone"
              label={t('SURVEY.APPLY.PHONE')}
              getValueFromEvent={eventValue((v) => digitsOnly(v, 9))}
              rules={[
                { required: true, message: t('SURVEY.APPLY.PHONE_REQ') },
                { pattern: /^\d{9}$/, message: t('SURVEY.APPLY.PHONE_REQ') },
              ]}
            >
              <Input addonBefore="+998" placeholder="931234567" inputMode="numeric" maxLength={9} />
            </Form.Item>
          </div>

          <div className="mt-2 flex flex-wrap justify-end gap-3">
            <Button danger icon={<X className="size-4" />} onClick={() => navigate(BACK)}>
              {t('UI.CANCEL')}
            </Button>
            <Button type="primary" htmlType="submit" loading={apply.isPending} icon={<Send className="size-4" />}>
              {apply.isPending ? t('UI.SENDING') : t('SURVEY.APPLY.SUBMIT')}
            </Button>
          </div>
        </Form>

        <div className="mt-5 flex gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm dark:border-brand-800 dark:bg-brand-500/5">
          <Info className="size-5 shrink-0 text-brand-600" />
          <TransHtml k="SURVEY.APPLY.NOTE" />
        </div>
      </div>
    </SubPage>
  );
}
