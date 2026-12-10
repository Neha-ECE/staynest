
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/search/${encodeURIComponent(search.trim())}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-md items-center rounded-full border bg-white p-2 shadow-sm"
    >
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search destinations..."
        className="w-full flex-1 bg-transparent px-3 text-sm outline-none"
      />

      <button
        type="submit"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500 text-white hover:bg-rose-600"
        aria-label="Search"
      >
        <Search size={20} />
      </button>
    </form>
  );
}
