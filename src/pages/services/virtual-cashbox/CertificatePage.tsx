import { Image } from 'antd';
import { VkSubPage } from './VkSubPage';

export default function CertificatePage() {
  return (
    <VkSubPage prefix="Sertifikat" subtitle="Bizning tizim rasmiy va sertifikatlangan">
      <div className="card mx-auto max-w-3xl p-3 [&_.ant-image]:!block [&_img]:!w-full [&_img]:rounded-2xl">
        <Image src="/assets/images/vr-kassa/certificate.png" alt="POS Virtual Kassa sertifikati" />
      </div>
    </VkSubPage>
  );
}
