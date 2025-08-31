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
