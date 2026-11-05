export interface LocationModel {
  id: number;
  region: string;
  district: string;
  fullname: string;
  phone: string;
  mobile_phone?: string;
  internal_phone?: string;
  address: string;
  region_uz?: string;
  region_ru?: string;
  region_en?: string;
  district_uz?: string;
  district_ru?: string;
  district_en?: string;
  fullname_uz?: string;
  fullname_ru?: string;
  fullname_en?: string;
  address_uz?: string;
  address_ru?: string;
  address_en?: string;
  map: string;
  worker?: string;
  worker_uz?: string;
  worker_en?: string;
  worker_ru?: string;
}

export type LanguageKey = 'uz' | 'ru' | 'en';

