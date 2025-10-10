// src/components/MyLocationButton.tsx
import { Button } from '@/components/ui/button';
import { useState } from 'react';

type Props = {
  map: google.maps.Map | null;
};

export default function MyLocationButton({ map }: Props) {
  const [locating, setLocating] = useState(false);

  const goToMyLocation = () => {
    if (!map) return;
    if (!('geolocation' in navigator)) {
      alert('이 브라우저는 위치 정보를 지원하지 않습니다.');
      return;
    }
    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const position = { lat: latitude, lng: longitude };

        // 지도 중심 이동입니다
        map.panTo(position);
        map.setZoom(15);

        // 파란 점 마커 추가입니다
        new google.maps.Marker({
          position,
          map,
          title: '현재 위치',
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#1a73e8',
            fillOpacity: 1,
            strokeColor: '#fff',
            strokeWeight: 2,
          },
        });

        setLocating(false);
      },
      () => {
        setLocating(false);
        alert('위치 정보를 가져올 수 없습니다.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div className="absolute bottom-4 right-4 z-10">
      <Button size="sm" onClick={goToMyLocation} disabled={locating}>
        {locating ? '확인 중…' : '내 위치'}
      </Button>
    </div>
  );
}
