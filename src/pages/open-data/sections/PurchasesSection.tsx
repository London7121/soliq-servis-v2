import { useDeferredValue, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Table } from 'antd';
import { Search } from 'lucide-react';
import { PURCHASES, type Purchase } from '@/data/purchases';
import { formatNumber } from '@/lib/format';
import { SectionHeading } from './SectionHeading';

export default function PurchasesSection() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const q = useDeferredValue(query.trim().toLowerCase());
  const rows = q ? PURCHASES.filter((p) => `${p.productName} ${p.description}`.toLowerCase().includes(q)) : PURCHASES;

  return (
    <>
      <SectionHeading title={t('purchases.title')} />
      <Input
        allowClear
        size="large"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        prefix={<Search className="mr-1 size-4 text-muted" />}
        placeholder={t('purchases.productName')}
        className="!mb-4"
      />
      <Table<Purchase>
        rowKey="id"
        dataSource={rows}
        pagination={false}
        scroll={{ x: 760 }}
        className="card overflow-hidden"
        locale={{ emptyText: t('purchases.empty') }}
        columns={[
          { title: t('purchases.number'), width: 64, render: (_, __, i) => i + 1 },
          { title: t('purchases.productName'), dataIndex: 'productName', width: 220, render: (v: string) => <b>{v}</b> },
          { title: t('purchases.description'), dataIndex: 'description', render: (v: string) => <span className="text-sm text-muted">{v}</span> },
          { title: t('purchases.quantity'), dataIndex: 'quantity', width: 110, align: 'right', render: (v: number) => <b className="tabular-nums">{formatNumber(v)}</b> },
        ]}
      />
    </>
  );
}
