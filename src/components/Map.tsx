import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';
import MyLocationButton from './MyLocationButton';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toLatLng } from '@/lib/coords';
import { createMarkerElement, injectMarkerStyles } from '@/lib/marker';

const UB_CENTER = { lat: 47.918873, lng: 106.917701 }; // Ulaanbaatar 중심 좌표 예시

export default function Map() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const { location, error } = useCurrentLocation();

  useEffect(() => {
    let markers: google.maps.Marker[] = [];

    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY!,
      version: 'weekly',
      libraries: ['places', 'marker'],
    });

    loader.load().then(async () => {
      const mapInstance = new google.maps.Map(mapRef.current!, {
        center: location ?? UB_CENTER,
        zoom: 14,
        mapId: import.meta.env.VITE_GMAPS_MAP_ID!,
        disableDefaultUI: false,
      });

      setMap(mapInstance);

      injectMarkerStyles();

      const snap = await getDocs(collection(db, 'places'));
      const bounds = new google.maps.LatLngBounds();

      snap.forEach((doc) => {
        const data = doc.data();
        try {
          const { lat, lng } = toLatLng(data.location);

          const el = createMarkerElement(data.name, data.categories);
          const advancedMarker = new google.maps.marker.AdvancedMarkerElement({
            position: { lat, lng },
            map: mapInstance,
            title: data.name,
            gmpClickable: true,
            content: el,
            zIndex: 100,
          });

          el.addEventListener('mouseenter', () => el.classList.add('--hover'));
          el.addEventListener('mouseleave', () =>
            el.classList.remove('--hover')
          );
          el.addEventListener('click', () => {
            el.classList.toggle('--selected');
          });

          markers.push(advancedMarker as unknown as google.maps.Marker);
          bounds.extend(new google.maps.LatLng(lat, lng));
        } catch (e) {
          console.error(e);
        }
      });
    });
    return () => {
      markers.forEach((m) => m.setMap(null));
      markers = [];
      setMap(null);
    };
  }, [location]);

  if (error) {
    return (
      <div className="h-dvh w-full flex items-center justify-center">
        위치 정보를 불러올 수 없습니다: {error}
      </div>
    );
  }

  return (
    <div className="h-dvh w-full">
      <div ref={mapRef} className="h-full w-full rounded-lg border" />
      <MyLocationButton map={map} />
    </div>
  );
}
