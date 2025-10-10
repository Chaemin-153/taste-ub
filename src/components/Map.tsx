import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';
import MyLocationButton from './MyLocationButton';

const UB_CENTER = { lat: 47.918873, lng: 106.917701 }; // Ulaanbaatar 중심 좌표 예시

export default function Map() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const { location, error } = useCurrentLocation();

  useEffect(() => {
    if (!location) return;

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

      new google.maps.Marker({
        position: { lat: location.lat, lng: location.lng },
        map,
        title: '현재 위치',
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: '#4285F4',
          fillOpacity: 1,
          strokeColor: 'white',
          strokeWeight: 2,
        },
      });
    });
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
