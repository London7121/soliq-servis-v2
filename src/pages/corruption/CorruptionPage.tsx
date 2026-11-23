import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Segmented, Table, Tabs } from 'antd';
import { ExternalLink, FileText, Globe, Info, Mail, Phone, Send, type LucideIcon } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import {
  CORRUPTION_CONTACTS,
  CORRUPTION_DOCUMENTS,
  CORRUPTION_PHONES,
  type CorruptionContact,
  type CorruptionFile,
} from '@/data/corruption';

const CONTACT_ICONS: Record<CorruptionContact['icon'], LucideIcon> = {
  mail: Mail,
  phone: Phone,
  send: Send,
  globe: Globe,
};

export default function CorruptionPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero title={t('NAV.CORRUPTION')} breadcrumbs={[{ label: t('NAV.CORRUPTION') }]} />

      <section className="container-page mt-8">
        <Tabs
          defaultActiveKey="channels"
          size="large"
          items={[
            { key: 'conflict', label: '1. Manfaatlar to‘qnashuvi to‘g‘risida', children: <ConflictTab /> },
            { key: 'corruption', label: '2. Meʼyoriy hujjatlar', children: <DocumentsTab /> },
            {
              key: 'channels',
              label: '3. Korrupsiyaga oid huquqbuzarliklar to‘g‘risidagi xabarlarni yuborish aloqa kanallari',
              children: <ChannelsTab />,
            },
          ]}
          className="[&_.ant-tabs-nav-list]:flex-wrap [&_.ant-tabs-tab]:!whitespace-normal"
        />
      </section>
    </>
  );
}

function FileList({ files }: { files: CorruptionFile[] }) {
  const docs = files.filter((f) => f.type !== 'image');
  const images = files.filter((f) => f.type === 'image');

  return (
    <div className="space-y-3">
      {docs.map((file) => (
        <a
          key={file.url + file.name}
          href={file.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-4 rounded-xl border border-line bg-surface p-4 transition hover:border-brand-300 hover:bg-brand-50/50 dark:hover:border-brand-700 dark:hover:bg-brand-500/5"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-brand-700 transition group-hover:border-tilla-300 group-hover:text-tilla-600 dark:text-brand-300">
            <FileText className="size-5" />
          </span>
          <span className="flex-1 leading-snug font-medium text-ink">{file.name}</span>
          <ExternalLink className="mt-1 size-4 shrink-0 text-muted group-hover:text-brand-600" />
        </a>
      ))}
      {images.length > 0 && (
        <Image.PreviewGroup>
          <div className="grid gap-4 pt-2 md:grid-cols-2">
            {images.map((img) => (
              <Image key={img.url} src={img.url} alt={img.name} className="rounded-xl" />
            ))}
          </div>
        </Image.PreviewGroup>
      )}
    </div>
  );
}

function ConflictTab() {
  const section = CORRUPTION_DOCUMENTS.find((s) => s.value === '4');
  return section ? <FileList files={section.files} /> : null;
}

function DocumentsTab() {
  const sections = CORRUPTION_DOCUMENTS.filter((s) => ['1', '2', '3'].includes(s.value));
  const [active, setActive] = useState(sections[0]?.value ?? '1');
  const current = sections.find((s) => s.value === active);

  return (
    <div>
      <Segmented
        size="large"
        value={active}
        onChange={(v) => setActive(String(v))}
        options={sections.map((s) => ({ value: s.value, label: s.category }))}
        className="mb-5 max-w-full overflow-x-auto"
      />
      {current && <FileList files={current.files} />}
    </div>
  );
}

function ChannelsTab() {
  const { t } = useTranslation();
  return (
    <div className="space-y-8">
      <div className="card p-6">
        <p className="mb-5 leading-relaxed text-ink/85">
          Agar Siz soliq xizmati xodimining oʻz mansab yoki xizmat mavqeidan shaxsiy manfaatlarini yoxud oʻzga shaxslarning
          manfaatlarini koʻzlab moddiy yoki nomoddiy naf olish maqsadida qonunga xilof ravishda foydalanishi, xuddi
          shuningdek bunday nafni qonunga xilof ravishda taqdim etishi kabi holatlardan xabardor boʻlsangiz, quyidagi aloqa
          kanallari orqali murojaat qilishingiz mumkin.
        </p>
        <div className="flex gap-4 rounded-xl border border-tilla-200 bg-tilla-50 p-5 dark:border-tilla-500/20 dark:bg-tilla-500/5">
          <Info className="size-6 shrink-0 text-tilla-500" />
          <div>
            <p className="mb-1 font-bold text-tilla-800 dark:text-tilla-300">{t('UI.NOTE')}</p>
            <p className="text-sm text-tilla-900/80 dark:text-tilla-100/80">
              Murojaatlar toʻgʻrisidagi qonun hujjatlarini buzganlik, xuddi shuningdek tuhmat va haqoratdan iborat murojaat
              berganlik belgilangan tartibda javobgarlikka sabab boʻladi.
            </p>
            <p className="mt-2 text-xs font-semibold text-tilla-700/80 dark:text-tilla-300/70">
              “Jismoniy va yuridik shaxslarning murojaatlari toʻgʻrisida”gi Qonun, 38-modda
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CORRUPTION_CONTACTS.map((item) => {
          const Icon = CONTACT_ICONS[item.icon];
          return (
            <div key={item.title} className="card card-hover p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-600 text-white">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-bold">{item.title}</p>
                  <p className="text-xs text-muted">{t('UI.CONTACT_INFO')}</p>
                </div>
              </div>
              {item.type === 'email' && (
                <a href={`mailto:${item.value}`} className="font-semibold text-brand-600 dark:text-brand-400">
                  {item.value}
                </a>
              )}
              {item.type === 'link' && (
                <a href={item.value} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-brand-600 dark:text-brand-400">
                  {item.label}
                  <ExternalLink className="size-3.5" />
                </a>
              )}
              {item.type === 'phones' && (
                <div className="space-y-2">
                  {item.values.map((p) => (
                    <div key={p.tel} className="flex items-center justify-between gap-2 text-sm">
                      <span className="text-muted">{p.label}</span>
                      <a href={`tel:${p.tel}`} className="font-bold text-brand-600 dark:text-brand-400">
                        {p.display}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div>
        <h2 className="mb-4 text-xl font-semibold">{t('UI.TAX_PHONES')}</h2>
        <Table
          rowKey="region"
          pagination={false}
          scroll={{ x: 640 }}
          dataSource={CORRUPTION_PHONES}
          className="card overflow-hidden"
          columns={[
            { title: 'T/r', width: 64, render: (_, __, i) => i + 1 },
            { title: t('UI.TAX_BODY'), dataIndex: 'region' },
            {
              title: t('UI.SECURITY'),
              dataIndex: 'security',
              render: (v: string) => <a href={`tel:${v}`} className="font-semibold text-brand-600 dark:text-brand-400">{v}</a>,
            },
            {
              title: t('UI.TRUST_PHONE'),
              dataIndex: 'trust',
              render: (v: string) => <a href={`tel:${v}`} className="font-semibold text-brand-600 dark:text-brand-400">{v}</a>,
            },
          ]}
        />
      </div>
    </div>
  );
}
