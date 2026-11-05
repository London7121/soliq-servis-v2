import { Collapse } from 'antd';

const FAQ = [
  { q: 'Which items are not eligible for a refund?', a: 'All food products are excluded.' },
  { q: 'Is there a minimum purchase amount?', a: 'Yes, minimum purchase amount: 300,000 UZS (VAT included).' },
  { q: 'How long does the card refund take?', a: 'Funds will be credited within 3 business days.' },
  {
    q: 'Can I get a refund for luxury goods?',
    a: 'Yes. Tax refunds are available for all eligible goods purchased in participating stores, including luxury items such as clothing, jewelry, and electronics.',
  },
  { q: 'What documents are required?', a: 'To receive a tax refund, you need: a receipt with a QR code, passport, boarding pass and the goods' },
  {
    q: 'How long must I keep the goods?',
    a: 'You must keep the purchased goods with you until you leave Uzbekistan. The goods will be checked by Tax Free officers at the airport before departure.',
  },
  { q: 'Can I get a refund for restaurant bills?', a: 'Restaurant services and food are not eligible.' },
];

export default function FaqPage() {
  return (
    <section className="container-page max-w-4xl py-12 md:py-16">
      <h1 className="mb-8 text-3xl font-extrabold md:text-4xl">Frequently Asked Questions</h1>
      <Collapse
        size="large"
        className="card !border-line [&_.ant-collapse-header]:!font-semibold"
        items={FAQ.map((f, i) => ({ key: i, label: f.q, children: <p className="text-ink/80">{f.a}</p> }))}
      />
    </section>
  );
}
