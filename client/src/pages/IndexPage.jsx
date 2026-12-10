import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.vite_api_url || "http://localhost:8000";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800";
const categories = [
  "All",
  "Beach",
  "Mountains",
  "Amazing views",
  "Countryside",
  "Cabins",
];

export default function IndexPage() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPlaces = async (key = "") => {
    try {
      setLoading(true);
      setError("");

      const url = key.trim()
        ? `${API_URL}/places/search/${encodeURIComponent(key.trim())}`
        : `${API_URL}/places`;

      const { data } = await axios.get(url);
      setPlaces(Array.isArray(data) ? data : data.places || []);
    } catch (err) {
      setError("Could not load places. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlaces();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadPlaces(search);
  };

  // the database has no category field, so match the word in title, address or description
  const visiblePlaces = places.filter((place) => {
    if (category === "All") return true;
    const text = `${place.title} ${place.address} ${place.description || ""}`.toLowerCase();
    return text.includes(category.toLowerCase());
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <form
        onSubmit={handleSearch}
        className="mx-auto mb-6 flex max-w-xl items-center rounded-full border px-5 py-2 shadow-sm"
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search destinations (for example: Nainital)"
          className="flex-1 border-none text-sm outline-none"
        />
        <button
          type="submit"
          className="ml-2 rounded-full bg-rose-500 px-4 py-2 text-sm text-white"
        >
          Search
        </button>
      </form>

      <div className="mb-8 flex flex-wrap justify-center gap-6 text-sm">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`border-b-2 pb-2 ${
              category === item
                ? "border-rose-500 text-rose-500"
                : "border-transparent text-gray-700"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <h1 className="mb-2 text-3xl font-semibold">Explore amazing places</h1>
      <p className="mb-8 text-gray-500">
        Discover unique stays and unforgettable experiences.
      </p>

      {loading && <p className="text-gray-500">Loading places...</p>}

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
      )}

      {!loading && !error && visiblePlaces.length === 0 && (
        <p className="text-gray-500">No places found. Try another search.</p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePlaces.map((place) => (
          <Link key={place._id} to={`/place/${place._id}`} className="group">
            <img
              src={place.photos?.[0] || FALLBACK_IMAGE}
              alt={place.title}
              className="h-56 w-full rounded-2xl object-cover"
            />
            <div className="mt-3 flex items-start justify-between gap-2">
              <h3 className="font-semibold group-hover:underline">
                {place.title}
              </h3>
            </div>
            <p className="text-sm text-gray-500">{place.address}</p>
            <p className="mt-1 text-sm">
              <span className="font-semibold">₹{place.price}</span> / night
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
