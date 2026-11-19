
import Image from './Image';

export default function PlaceGallery({ place }) {
  if (!place) return null;

  const photos = place.photos || [];

  if (photos.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded-2xl bg-gray-200 text-gray-500">
        No photos available
      </div>
    );
  }

  return (
    <div className="grid h-[400px] grid-cols-1 gap-2 overflow-hidden rounded-2xl md:grid-cols-2">

      {/* Main Image */}
      <div className="h-full overflow-hidden">
        <Image
          src={photos[0]}
          alt={place.title || 'Property'}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Other Images */}
      <div className="hidden grid-cols-2 grid-rows-2 gap-2 md:grid">
        {[1, 2, 3, 4].map((index) => (
          <div key={index} className="h-full overflow-hidden">
            {photos[index] ? (
              <Image
                src={photos[index]}
                alt={`${place.title || 'Property'} ${index + 1}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gray-200" />
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
