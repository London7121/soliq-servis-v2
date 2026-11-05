export interface Airport {
  name: string;
  code: string;
  /** Aeroport (default) yoki chegara posti — kartadagi ikonka shunga qarab tanlanadi */
  type?: 'airport' | 'border';
  locationText: string;
  operationalHours: string;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}
