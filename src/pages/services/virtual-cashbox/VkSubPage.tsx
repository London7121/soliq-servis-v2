import type { ComponentProps } from 'react';
import { SubPage } from '@/components/landing/SubPage';

/** Virtual kassa bo'lim sahifalari — orqaga havola /services/virtual-cashbox ga */
export function VkSubPage(props: Omit<ComponentProps<typeof SubPage>, 'backTo'>) {
  return <SubPage backTo="/services/virtual-cashbox" {...props} />;
}
