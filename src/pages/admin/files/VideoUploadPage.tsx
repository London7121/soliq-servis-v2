import { AdminPageHeader } from '../AdminPageHeader';
import { FileUploader } from './FileUploader';

/** Video va boshqa fayllarni CDN'ga yuklash; havolani sayt kontentiga qo'yish uchun */
export default function VideoUploadPage() {
  return (
    <>
      <AdminPageHeader title="Video yuklash" subtitle="Fayl CDN'ga yuklanadi, olingan havolani sahifalarga qo'yish mumkin" />
      <FileUploader historyKey="uploaded_files" />
    </>
  );
}
