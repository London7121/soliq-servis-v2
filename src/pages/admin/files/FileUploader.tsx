import { useState } from 'react';
import { App, Button, Input, Progress, Upload } from 'antd';
import { Check, Copy, FileImage, FileText, FileVideo, Paperclip, Trash2, UploadCloud } from 'lucide-react';
import { filesApi } from '@/api/files.api';
import { getErrorMessage } from '@/api/client';
import { formatDateTime, formatFileSize } from '@/lib/format';
import { AdminCard } from '../AdminPageHeader';

interface HistoryItem {
  name: string;
  url: string;
  type: 'video' | 'image' | 'pdf' | 'file';
  createdAt: number;
}

/** Yuklash tarixi brauzerda shuncha vaqt saqlanadi */
const HISTORY_TTL_MS = 10 * 60 * 60 * 1000;

function fileType(name: string): HistoryItem['type'] {
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  if (['mp4', 'webm', 'mov', 'avi'].includes(ext)) return 'video';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext)) return 'image';
  if (ext === 'pdf') return 'pdf';
  return 'file';
}

const TYPE_ICON = { video: FileVideo, image: FileImage, pdf: FileText, file: Paperclip };

function readHistory(key: string): HistoryItem[] {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? '[]') as HistoryItem[];
    return list.filter((f) => Date.now() - f.createdAt < HISTORY_TTL_MS);
  } catch {
    return [];
  }
}

/**
 * CDN'ga fayl yuklash (POST /admin/file/upload). `prefix` — CDN'dagi papka nomi.
 * Yuklangan fayl havolasini nusxalab sayt kontentiga qo'yish mumkin.
 * `historyKey` berilsa — oxirgi yuklanganlar ro'yxati brauzerda saqlanadi.
 */
export function FileUploader({ historyKey, accept }: { historyKey?: string; accept?: string }) {
  const { message } = App.useApp();
  const [file, setFile] = useState<File | null>(null);
  const [prefix, setPrefix] = useState('');
  const [progress, setProgress] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => (historyKey ? readHistory(historyKey) : []));
  const [copied, setCopied] = useState<string | null>(null);

  const saveHistory = (list: HistoryItem[]) => {
    setHistory(list);
    if (historyKey) localStorage.setItem(historyKey, JSON.stringify(list));
  };

  const upload = async () => {
    if (!file || !prefix.trim()) return;
    setProgress(0);
    try {
      const res = await filesApi.upload(file, prefix.trim(), setProgress);
      const url = res.data?.url ?? '';
      saveHistory([{ name: prefix.trim() || file.name, url, type: fileType(file.name), createdAt: Date.now() }, ...history]);
      setFile(null);
      setPrefix('');
      message.success('Fayl yuklandi');
    } catch (e) {
      message.error(`Fayl yuklanmadi: ${getErrorMessage(e)}`);
    } finally {
      setProgress(null);
    }
  };

  const copy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[440px_1fr]">
      <AdminCard className="space-y-4 p-6">
        <div>
          <p className="mb-1.5 text-sm font-semibold">Papka nomi (prefix)</p>
          <Input value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="masalan: videos" size="large" />
        </div>
        <Upload.Dragger
          accept={accept}
          showUploadList={false}
          beforeUpload={(f) => {
            setFile(f);
            return false;
          }}
        >
          <div className="py-6">
            <UploadCloud className="mx-auto mb-2 size-10 text-brand-500" />
            {file ? (
              <p className="font-semibold">
                {file.name} <span className="text-slate-500">({formatFileSize(file.size)})</span>
              </p>
            ) : (
              <p className="text-slate-500">Faylni shu yerga tashlang yoki bosing</p>
            )}
          </div>
        </Upload.Dragger>
        {progress !== null && <Progress percent={progress} />}
        <Button type="primary" size="large" block disabled={!file || !prefix.trim()} loading={progress !== null} onClick={upload}>
          Yuklash
        </Button>
      </AdminCard>

      <AdminCard className="p-6">
        <p className="mb-4 font-semibold">Yuklangan fayllar</p>
        {history.length === 0 && <p className="text-sm text-slate-500">Hozircha yo‘q</p>}
        <ul className="space-y-2">
          {history.map((f, i) => {
            const Icon = TYPE_ICON[f.type];
            return (
              <li key={f.url + i} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                <Icon className="size-5 shrink-0 text-brand-600" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{f.name}</p>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className="block truncate text-xs text-brand-600">
                    {f.url}
                  </a>
                  <p className="text-[11px] text-slate-400">{formatDateTime(f.createdAt)}</p>
                </div>
                <Button size="small" icon={copied === f.url ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />} onClick={() => copy(f.url)} />
                {historyKey && (
                  <Button size="small" danger type="text" icon={<Trash2 className="size-3.5" />} onClick={() => saveHistory(history.filter((_, j) => j !== i))} />
                )}
              </li>
            );
          })}
        </ul>
      </AdminCard>
    </div>
  );
}
