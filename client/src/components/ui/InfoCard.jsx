
import { Link } from 'react-router-dom';
import Image from './Image';

export default function InfoCard({ place }) {
  if (!place) return null;

  return (
    <Link
      to={`/place/${place._id}`}
      className="block overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg"
    >
      <div className="aspect-square overflow-hidden">
        <Image
          src={place.photos?.[0]}
          alt={place.title || 'Property'}
          className="h-full w-full transition duration-300 hover:scale-105"
        />
      </div>

      <div className="p-3">
        <h2 className="truncate font-semibold">
          {place.title || 'Beautiful place'}
        </h2>

        <p className="mt-1 truncate text-sm text-gray-500">
          {place.address || 'Location not available'}
        </p>

        {place.price && (
          <p className="mt-2 text-sm">
            <span className="font-semibold">₹{place.price}</span>
            <span className="text-gray-500"> night</span>
          </p>
        )}
      </div>
    </Link>
  );
}
