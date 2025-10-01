import { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

const UB_CENTER = { lat: 47.918873, lng: 106.917701 }; // Ulaanbaatar 중심 좌표 예시

export default function Map() {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let map: google.maps.Map | null = null;
    let marker: google.maps.Marker | null = null;

    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY!,
      version: 'weekly',
      libraries: ['places'],
    });

    loader.load().then(async () => {
      const { Map } = (await google.maps.importLibrary(
        'maps'
      )) as google.maps.MapsLibrary;
      map = new Map(mapRef.current!, {
        center: UB_CENTER,
        zoom: 13,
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

      marker = new google.maps.Marker({
        position: UB_CENTER,
        map,
        title: 'Taste UB',
      });
    });

    return () => {
      // 구글 맵은 명시적인 destroy가 없어 참조만 정리합니다
      marker = null;
      map = null;
    };
  }, []);

  return (
    <div className="h-dvh w-full">
      {/* 부모의 높이가 있어야 지도 div가 보입니다 */}
      <div ref={mapRef} className="h-full w-full rounded-lg border" />
    </div>
  );
}
