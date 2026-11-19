
import { Link } from 'react-router-dom';
import Image from './Image';

export default function PlaceCards({ places = [] }) {
  if (places.length === 0) {
    return (
      <div className="py-10 text-center text-gray-500">
        No places found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {places.map((place) => (
        <Link
          to={`/place/${place._id}`}
          key={place._id}
          className="group"
        >
          <div className="aspect-square overflow-hidden rounded-2xl">
            <Image
              src={place.photos?.[0]}
              alt={place.title || 'Property'}
              className="h-full w-full transition duration-300 group-hover:scale-105"
            />
          </div>

          <div className="mt-3">
            <h2 className="truncate font-semibold">
              {place.title}
            </h2>

            <p className="truncate text-sm text-gray-500">
              {place.address}
            </p>

            <p className="mt-2 text-sm">
              <strong>₹{place.price}</strong> per night
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

