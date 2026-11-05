import { Select } from 'antd';
import { useAdminServices } from '@/queries/services.queries';

/** Xizmat bo'yicha filtr (statistika va lidlar sahifalari uchun) */
export function ServiceSelect({ value, onChange }: { value?: number; onChange: (id?: number) => void }) {
  const { data } = useAdminServices({ page: 1, limit: 100 });
  return (
    <Select
      allowClear
      showSearch={{ optionFilterProp: 'label' }}
      placeholder="Barcha xizmatlar"
      value={value}
      onChange={(v) => onChange(v ?? undefined)}
      options={(data?.services ?? []).map((s) => ({ value: s.id, label: `#${s.id} · ${s.name_uz}` }))}
      className="!w-72"
    />
  );
}
