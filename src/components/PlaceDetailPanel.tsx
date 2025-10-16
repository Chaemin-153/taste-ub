import { X } from 'lucide-react';

type Place = {
  id: string;
  name?: string;
  address?: string;
  categories?: string[];
  ratingAvg?: number;
  ratingCount?: number;
  phone?: string;
  location?: { lat: number; lng: number };
};

export default function PlaceDetailPanel({
  place,
  onClose,
}: {
  place: Place | null;
  onClose: () => void;
}) {
  if (!place) return null;
  return (
    <aside className="h-dvh border-r bg-white/95 backdrop-blur overflow-y-auto">
      <div className="h-12 px-4 border-b flex items-center justify-between">
        <div className="font-semibold">{place.name ?? '가게 정보'}</div>
        <button
          aria-label="닫기"
          onClick={onClose}
          className="p-1 rounded hover:bg-black/5"
        >
          <X size={18} />
        </button>
      </div>

      <div className="p-4 space-y-3">
        {place.address && (
          <p className="text-sm text-neutral-800">{place.address}</p>
        )}

        {(place.ratingAvg ?? 0) > 0 && (
          <p className="text-sm">
            평점 <b>{place.ratingAvg?.toFixed(1)}</b>
            <span className="text-neutral-500">
              {' '}
              ({place.ratingCount ?? 0}명)
            </span>
          </p>
        )}

        {place.categories?.length ? (
          <div>
            <div className="text-xs text-neutral-500 mb-1">카테고리</div>
            <div className="flex flex-wrap gap-2">
              {place.categories.map((c) => (
                <span
                  key={c}
                  className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 border"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {place.phone && (
          <p className="text-sm">
            전화:{' '}
            <a className="underline" href={`tel:${place.phone}`}>
              {place.phone}
            </a>
          </p>
        )}
        {/* 메뉴, 리뷰, 사진 추가 예정 */}
      </div>
    </aside>
  );
}
