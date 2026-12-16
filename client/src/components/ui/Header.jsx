import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../../providers/UserProvider.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Header() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get(`${API_URL}/user/logout`, { withCredentials: true });
    } catch (err) {
      console.log("Logout request failed:", err);
    } finally {
      logout();
      navigate("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-rose-500">StayNest</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/account/places/new"
                className="rounded-full bg-rose-500 px-4 py-2 text-sm text-white"
              >
                + Add place
              </Link>

              <Link
                to="/account/places"
                className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
              >
                My places
              </Link>

              <Link
                to="/account/bookings"
                className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
              >
                My bookings
              </Link>

              <Link
                to="/account"
                className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
              >
                {user.name}
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}