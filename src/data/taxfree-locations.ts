/**
 * Tax Free qaytarish punktlari — aeroportlar va chegara postlari (/en/taxfree-locations).
 */
export interface TaxfreeLocation {
  name: string;
  code: string;
  /** Aeroport (standart) yoki chegara posti — kartadagi ikonka shunga qarab tanlanadi */
  type?: 'airport' | 'border';
  locationText: string;
  operationalHours: string;
  description: string;
  coordinates: { lat: number; lng: number };
}

export const TAXFREE_LOCATIONS: TaxfreeLocation[] = [
  {
    name: 'Tashkent International Airport',
    code: 'TAS',
    locationText: '13 Qumariq Street, Sergeli District, Tashkent, Uzbekistan',
    operationalHours: '24/7 Operations',
    description: 'Tax Free refund service available at the departures area.',
    coordinates: { lat: 41.262499, lng: 69.266363 },
  },
  {
    name: 'Samarkand International Airport',
    code: 'SKD',
    locationText: '1 Ibn Sino Street, Samarkand, Uzbekistan',
    operationalHours: 'Planned Operations',
    description: 'Tax Free refund service available at the airport.',
    coordinates: { lat: 39.695773, lng: 66.990974 },
  },
  {
    name: 'Bukhara International Airport',
    code: 'BHK',
    locationText: '251 Bahouddin Naqshband Street, Bukhara, Uzbekistan',
    operationalHours: 'Planned Operations',
    description:
      'Convenient refund point for tourists departing from Bukhara.',
    coordinates: { lat: 39.766951, lng: 64.4754704 },
  },
  {
    name: 'Khorezm, Urgench International Airport',
    code: 'UGC',
    locationText:
      'Uch Area, Chakkasholikor Village, Urgench District, Uzbekistan',
    operationalHours: 'Planned Operations',
    description:
      'Uch Area, Chakkasholikor Village, Urgench District, Uzbekistan',
    coordinates: { lat: 41.584943, lng: 60.633368 },
  },
  {
    name: 'Navoi International Airport',
    code: 'NVI',
    locationText:
      'Malik Rabot Area, Karmana District, Navoi Region, Uzbekistan',
    operationalHours: 'Planned Operations',
    description:
      'Tax Free refund processing available for international passengers.',
    coordinates: { lat: 40.122312, lng: 65.1766692 },
  },
  {
    name: 'Fergana International Airport',
    code: 'FEG',
    locationText: '16 Aeroport Street, Fergana, Uzbekistan',
    operationalHours: 'Planned Operations',
    description: 'Refund services available for departing travelers.',
    coordinates: { lat: 40.3759929, lng: 71.7519685 },
  },
  {
    name: 'Namangan Airport',
    code: 'NMA',
    locationText: 'Aeroport Street, Namangan, Uzbekistan',
    operationalHours: 'Planned Operations',
    description: 'Tax Free refund service available before departure.',
    coordinates: { lat: 40.9835297, lng: 71.5747135 },
  },
  {
    name: 'Andijan Airport',
    code: 'AZN',
    locationText: '1 Novokoltsevaya Street, Andijan, Uzbekistan',
    operationalHours: 'Planned Operations',
    description: 'Refund service point for international travelers.',
    coordinates: { lat: 40.7391385, lng: 72.3131248 },
  },
  {
    name: 'Qarshi Airport',
    code: 'KSQ',
    locationText: '3 Buyuk Turon Street, Qarshi, Uzbekistan',
    operationalHours: 'Planned Operations',
    description: 'Tax Free refund available at the airport terminal.',
    coordinates: { lat: 38.811283, lng: 65.7742556 },
  },
  {
    name: 'Termiz Airport',
    code: 'TMJ',
    locationText: "Navro'z Neighborhood, Termez, Uzbekistan",
    operationalHours: 'Planned Operations',
    description: 'Refund services for departing passengers.',
    coordinates: { lat: 37.280422, lng: 67.317697 },
  },
  {
    name: 'Nukus Airport',
    code: 'NCU',
    locationText: 'A. Dosnazarov Street, Nukus, Uzbekistan',
    operationalHours: 'Planned Operations',
    description: 'Tax Free refund processing point for travelers.',
    coordinates: { lat: 42.4819238, lng: 59.6173394 },
  },
  {
    name: 'Gishtkuprik Border Customs Post',
    code: 'BORDER POST',
    type: 'border',
    locationText:
      'Gishtkuprik MGC, Guliston KGC, Tashkent District, Tashkent Region, Uzbekistan',
    operationalHours: 'Planned Operations',
    description: 'Tax Free refund point at the Gishtkuprik border crossing.',
    coordinates: { lat: 41.469887, lng: 69.357331 },
  },
];
