import { Image } from 'antd';
import { VkSubPage } from './VkSubPage';

export default function DashboardPage() {
  return (
    <VkSubPage prefix="Real vaqtda" accent="nazorat qiling" subtitle="Biznesingizning barcha ko‘rsatkichlari boshqaruv panelida kuzatib boring">
      <div className="card overflow-hidden p-2 [&_.ant-image]:!block [&_img]:!w-full [&_img]:rounded-2xl">
        <Image src="/assets/images/vr-kassa/Bosh sahifa (3) 1.png" alt="POS Virtual Kassa dashboard" />
      </div>
    </VkSubPage>
  );
}
