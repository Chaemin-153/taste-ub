import type { GeoPoint } from 'firebase/firestore';

export type LatLng = { lat: number; lng: number };

export function toLatLng(location: GeoPoint): LatLng {
  if (location?.latitude !== undefined && location?.longitude !== undefined) {
    return { lat: location.latitude, lng: location.longitude };
  }

  throw new Error('Invalid location field');
}
