import { AdminIconName } from './icons/icons';

export interface AdminMenuItem {
    label: string;
    route: string;
    icon: AdminIconName;
}

export interface AdminMenuSection {
    title: string;
    items: AdminMenuItem[];
}

export const ADMIN_MENU: AdminMenuSection[] = [
    {
    title: 'ADMIN.CONTENT',
    items: [
        {
        label: 'NAV.NEWS',
        route: '/admin/news-list',
        icon: 'news',
        },
        {
        label: 'ADS.LIST.TITLE',
        route: '/admin/ads',
        icon: 'ads',
        },
        {
        label: "E'lonlar",
        route: '/admin/vacancy-admin',
        icon: 'vacancy',
        },
        {
        label: 'Murojaatlar',
        route: '/admin/appeals',
        icon: 'appeals',
        },
        {
        label: 'Mahsulotlar va xizmatlar',
        route: '/admin/products-and-services',
        icon: 'appeals',
        },
        {
        label: 'Mahsulotlar va xizmatlar statistikasi',
        route: '/admin/products-and-services-stats',
        icon: 'appeals',
        },
        {
        label: 'Murojaatlar (Leads)',
        route: '/admin/product-and-services-leads',
        icon: 'appeals',
        },
        {
        label: 'Marksheydr',
        route: '/admin/admin-surveying-apply',
        icon: 'survey',
        },
        {
        label: 'Video',
        route: '/admin/videos',
        icon: 'video',
        },
        {
        label: 'VR-kassa',
        route: '/admin/vr-kassa',
        icon: 'cash',
        },
    ],
    },
];
