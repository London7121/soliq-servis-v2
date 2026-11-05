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
      message.success('Arizangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.', 4);
      setTimeout(() => navigate(BACK), 2000);
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });

  const minLen = (n: number, msg: string) => ({ min: n, message: msg });

  return (
    <SubPage backTo={BACK} backLabel="Xizmatlarga qaytish" prefix="Ariza" accent="yuborish">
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
            <span className="grid size-12 place-items-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-500/10">
              <FilePenLine className="size-6" />
            </span>
            <div>
              <p className="font-bold">Ma’lumotlarni to‘ldiring</p>
              <p className="text-sm text-muted">Barcha maydonlar to‘ldirilishi shart</p>
            </div>
          </div>

          <Form.Item name="services" label="Xizmat turi" rules={[{ required: true, message: 'Xizmat turini tanlang' }]}>
            <Select
              mode="multiple"
              allowClear
              placeholder="Xizmat turlarini tanlang"
              showSearch={{ optionFilterProp: 'label' }}
              options={SURVEYING_SERVICES.map((s) => ({ value: s.id, label: s.title }))}
            />
          </Form.Item>

          <div className="grid gap-x-5 md:grid-cols-2">
            <Form.Item name="companyName" label="Kompaniya nomi" rules={[{ required: true, message: 'Kompaniya nomini kiriting' }, minLen(3, 'Kamida 3 ta belgi bo‘lishi kerak')]}>
              <Input placeholder="Masalan: OOO 'Alpomish'" />
            </Form.Item>
            <Form.Item
              name="stir"
              label="Tashkilot STIR"
              getValueFromEvent={eventValue((v) => digitsOnly(v, 9))}
              rules={[
                { required: true, message: 'STIR kiriting' },
                { pattern: /^\d{9}$/, message: 'STIR 9 ta raqamdan iborat bo‘lishi kerak' },
              ]}
            >
              <Input placeholder="123456789" inputMode="numeric" maxLength={9} />
            </Form.Item>
            <Form.Item name="regionId" label="Viloyat" rules={[{ required: true, message: 'Viloyatni tanlang' }]}>
              <Select
                allowClear
                showSearch={{ optionFilterProp: 'label' }}
                placeholder="Viloyatni tanlang"
                options={UZ_REGIONS.map((r) => ({ value: r.id, label: r.name }))}
                onChange={() => form.setFieldValue('districtId', undefined)}
              />
            </Form.Item>
            <Form.Item
              name="districtId"
              label="Tuman"
              rules={[{ required: true, message: 'Tumanni tanlang' }]}
              extra={!regionId && 'Tuman tanlash uchun avval viloyatni belgilang'}
            >
              <Select
                allowClear
                disabled={!regionId}
                showSearch={{ optionFilterProp: 'label' }}
                placeholder="Avval viloyatni tanlang"
                options={districts.map((d) => ({ value: d.id, label: d.name }))}
              />
            </Form.Item>
            <Form.Item name="mineName" label="Kon nomi" rules={[{ required: true, message: 'Kon nomini kiriting' }, minLen(2, 'Kon nomini kiriting')]}>
              <Input placeholder="Masalan: Tillakon" />
            </Form.Item>
            <Form.Item name="productName" label="Mahsulot nomi" rules={[{ required: true, message: 'Mahsulot nomini kiriting' }, minLen(2, 'Mahsulot nomini kiriting')]}>
              <Input placeholder="Masalan: oltin, tosh" />
            </Form.Item>
            <Form.Item
              name="phone"
              label="Telefon raqam"
              getValueFromEvent={eventValue((v) => digitsOnly(v, 9))}
              rules={[
                { required: true, message: 'Telefon raqamini kiriting' },
                { pattern: /^\d{9}$/, message: 'Telefon raqamini kiriting' },
              ]}
            >
              <Input addonBefore="+998" placeholder="931234567" inputMode="numeric" maxLength={9} />
            </Form.Item>
          </div>

          <div className="mt-2 flex flex-wrap justify-end gap-3">
            <Button danger icon={<X className="size-4" />} onClick={() => navigate(BACK)}>
              Bekor qilish
            </Button>
            <Button type="primary" htmlType="submit" loading={apply.isPending} icon={<Send className="size-4" />}>
              {apply.isPending ? 'Yuborilmoqda...' : 'Ariza yuborish'}
            </Button>
          </div>
        </Form>

        <p className="mt-5 flex gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm dark:border-brand-800 dark:bg-brand-500/5">
          <Info className="size-5 shrink-0 text-brand-600" />
          <span>
            Arizangiz ko‘rib chiqilgandan so‘ng, ko‘rsatilgan telefon raqamiga <strong>1–3 ish kuni</strong> ichida aloqaga chiqiladi.
          </span>
        </p>
      </div>
    </SubPage>
  );
}
