import { useEffect, useMemo, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';
import MyLocationButton from './MyLocationButton';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toLatLng } from '@/lib/coords';
import { createMarkerElement, injectMarkerStyles } from '@/lib/marker';
import PlaceListPanel from './PlaceListPanel';
import PlaceDetailPanel from './PlaceDetailPanel';

type Placetype = {
  id: string;
  name?: string;
  address?: string;
  categories?: string[];
  ratingAvg?: number;
  ratingCount?: number;
  phone?: string;
  location?: { lat: number; lng: number };
};

const UB_CENTER = { lat: 47.918873, lng: 106.917701 }; // Ulaanbaatar 중심 좌표 예시

export default function Map() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const { location, error } = useCurrentLocation();

  const [selectedPlace, setSelectedPlace] = useState<Placetype | null>(null);
  const [places, setPlaces] = useState<Placetype[]>([]);

  const detailPanelOpen = selectedPlace;

  const gridStyle = useMemo(() => {
    return {
      gridTemplateColumns: detailPanelOpen ? '320px 360px 1fr' : '320px 1fr',
    } as React.CSSProperties;
  }, [detailPanelOpen]);

  useEffect(() => {
    let markers: google.maps.marker.AdvancedMarkerElement[] = [];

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
      const loadedPlaces: Placetype[] = [];
      let rank = 1;

      snap.forEach((doc) => {
        const data = doc.data();
        try {
          const { lat, lng } = toLatLng(data.location);
          const pos = { lat, lng };

          // 맛집 리스트 로드
          const place: Placetype = {
            id: doc.id,
            name: data.name,
            address: data.address,
            categories: data.categories,
            ratingAvg: data.ratingAvg,
            ratingCount: data.ratingCount,
            phone: data.phone,
            location: pos,
          };
          loadedPlaces.push(place);

          // Marker 생성
          const el = createMarkerElement(rank, data.name, data.categories);
          const advancedMarker = new google.maps.marker.AdvancedMarkerElement({
            position: pos,
            map: mapInstance,
            title: data.name,
            gmpClickable: true,
            content: el,
            zIndex: 100,
          });

          el.addEventListener('click', () => {
            setSelectedPlace(place);
            mapInstance.panTo(pos);
            if (mapInstance.getZoom() ?? 13 < 15) mapInstance.setZoom(15);
          });

          markers.push(advancedMarker);
          bounds.extend(new google.maps.LatLng(lat, lng));
          rank++;
        } catch (e) {
          console.error('invalid place', data, e);
        }
      });

      setPlaces(loadedPlaces);
      if (!location) {
        mapInstance.fitBounds(bounds);
      }
    });

    return () => {
      setSelectedPlace(null);
      setPlaces([]);
      setMap(null);
      markers = [];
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
    <div className="h-dvh w-full grid overflow-hidden" style={gridStyle}>
      {/* 맛집 리스트 패널 */}
      <PlaceListPanel
        places={places}
        selectedId={selectedPlace?.id ?? null}
        onSelect={(p) => {
          setSelectedPlace(p);
          if (map) {
            map.panTo(p.location!);
            if ((map.getZoom() ?? 13) < 15) map.setZoom(15);
          }
        }}
      />
      {/* 맛집 상세정보 패널 */}
      {detailPanelOpen ? (
        <PlaceDetailPanel
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
        />
      ) : null}
      <div ref={mapRef} className="h-full w-full rounded-lg border" />
      <MyLocationButton map={map} />
    </div>
  );
}
