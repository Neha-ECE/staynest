
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-12 border-t bg-white px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">

        <Link to="/" className="text-xl font-bold text-rose-500">
          airbnb
        </Link>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Airbnb Clone. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
