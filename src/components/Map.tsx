import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';
import MyLocationButton from './MyLocationButton';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toLatLng } from '@/lib/coords';

const UB_CENTER = { lat: 47.918873, lng: 106.917701 }; // Ulaanbaatar 중심 좌표 예시

export default function Map() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const { location, error } = useCurrentLocation();

  useEffect(() => {
    if (!location) return;

    let markers: google.maps.Marker[] = [];

    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY!,
      version: 'weekly',
      libraries: ['places'],
    });

    loader.load().then(async () => {
      const mapInstance = new google.maps.Map(mapRef.current!, {
        center: location ?? UB_CENTER,
        zoom: 14,
        disableDefaultUI: false,
        styles: [
          {
            featureType: 'landscape.man_made',
            elementType: 'geometry',
            stylers: [
              {
                color: '#f7f1df',
              },
            ],
          },
          {
            featureType: 'landscape.natural',
            elementType: 'geometry',
            stylers: [
              {
                color: '#d0e3b4',
              },
            ],
          },
          {
            featureType: 'landscape.natural.terrain',
            elementType: 'geometry',
            stylers: [
              {
                visibility: 'off',
              },
            ],
          },
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [
              {
                visibility: 'off',
              },
            ],
          },
          {
            featureType: 'poi.business',
            elementType: 'all',
            stylers: [
              {
                visibility: 'off',
              },
            ],
          },
          {
            featureType: 'poi.medical',
            elementType: 'geometry',
            stylers: [
              {
                color: '#fbd3da',
              },
            ],
          },
          {
            featureType: 'poi.park',
            elementType: 'geometry',
            stylers: [
              {
                color: '#bde6ab',
              },
            ],
          },
          {
            featureType: 'road',
            elementType: 'geometry.stroke',
            stylers: [
              {
                visibility: 'off',
              },
            ],
          },
          {
            featureType: 'road',
            elementType: 'labels',
            stylers: [
              {
                visibility: 'off',
              },
            ],
          },
          {
            featureType: 'road.highway',
            elementType: 'geometry.fill',
            stylers: [
              {
                color: '#ffe15f',
              },
            ],
          },
          {
            featureType: 'road.highway',
            elementType: 'geometry.stroke',
            stylers: [
              {
                color: '#efd151',
              },
            ],
          },
          {
            featureType: 'road.arterial',
            elementType: 'geometry.fill',
            stylers: [
              {
                color: '#ffffff',
              },
            ],
          },
          {
            featureType: 'road.local',
            elementType: 'geometry.fill',
            stylers: [
              {
                color: 'black',
              },
            ],
          },
          {
            featureType: 'transit.station.airport',
            elementType: 'geometry.fill',
            stylers: [
              {
                color: '#cfb2db',
              },
            ],
          },
          {
            featureType: 'water',
            elementType: 'geometry',
            stylers: [
              {
                color: '#a2daf2',
              },
            ],
          },
        ],
      });

      setMap(mapInstance);

      const snap = await getDocs(collection(db, 'places'));
      const bounds = new google.maps.LatLngBounds();

      snap.forEach((doc) => {
        const data = doc.data();
        try {
          const { lat, lng } = toLatLng(data.location);
          const m = new google.maps.Marker({
            position: { lat, lng },
            map: mapInstance,
            title: data.name,
            label: {
              text: data.name,
              color: '#333',
              fontSize: '12px',
              fontWeight: '600',
            },
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: '#F00',
              fillOpacity: 1,
              strokeWeight: 2,
              strokeColor: '#FFF',
              labelOrigin: new google.maps.Point(0, 2),
            },
          });

          markers.push(m);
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
