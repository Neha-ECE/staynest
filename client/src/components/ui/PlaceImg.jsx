
import PlaceImg from './PlaceImg';

export default function PlaceGallery({ place }) {
  if (!place) return null;

  const photos = place.photos || [];

  if (photos.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded-2xl bg-gray-200">
        No photos available
      </div>
    );
  }

  return (
    <div className="grid h-[400px] grid-cols-1 gap-2 overflow-hidden rounded-2xl md:grid-cols-2">

      <div className="overflow-hidden">
        <PlaceImg place={place} index={0} />
      </div>

      <div className="hidden grid-cols-2 grid-rows-2 gap-2 md:grid">
        {[1, 2, 3, 4].map((index) => (
          <div key={index} className="overflow-hidden">
            <PlaceImg place={place} index={index} />
          </div>
        ))}
      </div>

    </div>
  );
}


