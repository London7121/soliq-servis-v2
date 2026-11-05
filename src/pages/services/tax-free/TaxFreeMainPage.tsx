import { Link } from 'react-router';
import { App, Button, Form, Image, Input } from 'antd';
import { ArrowUpRight, CalendarDays, IdCard, MapPin, Send } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { formatDate } from '@/lib/format';
import { eventValue, maskUzPhone, UZ_PHONE_PATTERN } from '@/lib/masks';

/** Tax Free (inglizcha) — xorijliklar uchun xizmatlar */
const SERVICES = [
  { title: 'Tax Free', subtitle: 'For Overseas Business', Icon: MapPin, route: 'https://taxfree.soliq.uz/' },
  { title: 'Tax residency', subtitle: 'Obtain a Certificate', Icon: IdCard, route: '/services/residency-certificate' },
];

const HIGHLIGHTS = Array.from({ length: 3 }, () => ({
  image: 'https://cdn.soliqservis.uz/service/taxfree/2f273fe4-523d-4985-b889-f335f15c57f2.png',
  date: '2026-02-12',
  title: 'Nearly 6 Billion UZS VAT returned to Foreign Citizens in 2025',
}));

const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2990.986!2d69.2651742!3d41.2623817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae601fa41043df%3A0xd14b2c3769ec3da9!2sInternational%20Airport%20Terminal%202!5e0!3m2!1sen!2s!4v1707659999999';

export default function TaxFreeMainPage() {
  const { message } = App.useApp();
  const [form] = Form.useForm();

  return (
    <>
      <PageHero title="Tax Free" subtitle="VAT refund for foreign citizens in Uzbekistan" breadcrumbs={[{ label: 'Tax Free' }]} />

      <section className="container-page mt-10 grid gap-4 sm:grid-cols-2">
        {SERVICES.map(({ title, subtitle, Icon, route }) => {
          const content = (
            <>
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg">
                <Icon className="size-7" />
              </span>
              <span className="flex-1">
                <span className="block text-xl font-bold">{title}</span>
                <span className="text-muted">{subtitle}</span>
              </span>
              <ArrowUpRight className="size-5 text-muted transition group-hover:text-brand-600" />
            </>
          );
          const cls = 'card card-hover group flex items-center gap-5 p-6';
          return route.startsWith('http') ? (
            <a key={title} href={route} target="_blank" rel="noopener noreferrer" className={cls}>
              {content}
            </a>
          ) : (
            <Link key={title} to={route} className={cls}>
              {content}
            </Link>
          );
        })}
      </section>

      <section className="container-page mt-16">
        <h2 className="mb-6 text-3xl font-extrabold">Highlights</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={i} delay={i * 80} className="card overflow-hidden">
              <div className="aspect-video overflow-hidden [&_.ant-image]:!size-full [&_img]:!size-full [&_img]:object-cover">
                <Image src={h.image} alt="" />
              </div>
              <div className="p-5">
                <span className="mb-2 inline-flex items-center gap-1.5 text-sm text-muted">
                  <CalendarDays className="size-4" />
                  {formatDate(h.date)}
                </span>
                <h3 className="font-bold">{h.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <h2 className="mb-6 text-3xl font-extrabold">Contact us</h2>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="card overflow-hidden">
            <iframe title="Tashkent International Airport, Terminal 2" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[420px] w-full border-0" />
          </div>
          <div className="card p-6 md:p-8">
            <h3 className="mb-5 text-2xl font-extrabold">Contact form</h3>
            <Form
              form={form}
              layout="vertical"
              size="large"
              onFinish={() => {
                message.success('Ma’lumotlar yuborildi');
                form.resetFields();
              }}
            >
              <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Name is required' }]}>
                <Input />
              </Form.Item>
              <Form.Item
                name="phone"
                label="Phone"
                getValueFromEvent={eventValue(maskUzPhone)}
                rules={[
                  { required: true, message: 'Phone number is mandatory' },
                  { pattern: UZ_PHONE_PATTERN, message: '90 123-45-67' },
                ]}
              >
                <Input addonBefore="+998" inputMode="numeric" placeholder="90 123-45-67" />
              </Form.Item>
              <Form.Item name="message" label="Message" rules={[{ required: true, message: 'Message cannot be empty.' }]}>
                <Input.TextArea rows={4} />
              </Form.Item>
              <Button type="primary" htmlType="submit" block icon={<Send className="size-4" />}>
                Send
              </Button>
            </Form>
          </div>
        </div>
      </section>
    </>
  );
}
