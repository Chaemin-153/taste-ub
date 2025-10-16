import { Input } from './ui/input';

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

export default function PlaceListPanel({
  places,
  selectedId,
  onSelect,
}: {
  places: Placetype[];
  selectedId: string | null;
  onSelect: (p: Placetype) => void;
}) {
  return (
    <aside className="h-dvh border-r bg-white/95 backdrop-blur overflow-y-auto">
      <Input
        placeholder="음식점 검색"
        className="p-4 m-auto mt-2 w-[300px] border-blue-600"
      />
      <div className="h-12 flex items-center px-4 border-b font-semibold">
        맛집 목록
      </div>
      <ul className="p-2 space-y-2">
        {places.map((p, idx) => {
          const selected = p.id === selectedId;
          return (
            <li key={p.id}>
              <button
                onClick={() => onSelect(p)}
                className={[
                  'w-full text-left rounded-xl border px-3 py-2',
                  'hover:bg-black/5 transition',
                  selected
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-neutral-200 bg-white',
                ].join(' ')}
              >
                <div className="text-sm font-semibold">
                  {idx + 1}. {p.name ?? '이름 없음'}
                </div>
                {p.address && (
                  <div className="text-xs text-neutral-600 mt-0.5 line-clamp-1">
                    {p.address}
                  </div>
                )}
                {(p.ratingAvg ?? 0) > 0 && (
                  <div className="text-xs text-neutral-700 mt-0.5">
                    평점 <b>{p.ratingAvg?.toFixed(1)}</b>
                    <span className="text-neutral-500">
                      {' '}
                      ({p.ratingCount ?? 0})
                    </span>
                  </div>
                )}
                {p.categories?.length ? (
                  <div className="mt-1 flex gap-1 flex-wrap">
                    {p.categories.slice(0, 3).map((c) => (
                      <span
                        key={c}
                        className="text-[10px] px-1.5 py-0.5 rounded-full border bg-neutral-50"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
