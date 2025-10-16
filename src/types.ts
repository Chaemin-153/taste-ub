export type Placetype = {
  id: string;
  name?: string;
  address?: string;
  categories?: string[];
  ratingAvg?: number;
  ratingCount?: number;
  phone?: string;
  location?: { lat: number; lng: number };
};
