import { AdminPageHeader } from '../AdminPageHeader';
import { FileUploader } from './FileUploader';

/** VR-kassa dasturi fayllarini (o'rnatuvchi, qo'llanma) CDN'ga yuklash */
export default function VrKassaUploadPage() {
  return (
    <>
      <AdminPageHeader title="VR-kassa fayllari" subtitle="O‘rnatuvchi va qo‘llanma fayllarini CDN'ga yuklash" />
      <FileUploader />
    </>
  );
}
