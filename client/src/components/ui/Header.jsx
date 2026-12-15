import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../../providers/UserProvider.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Header() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // clear the token cookie on the server
      await axios.get(`${API_URL}/user/logout`, { withCredentials: true });
    } catch (err) {
      console.log("Logout request failed:", err);
    } finally {
      // clear the user in the app and localStorage
      logout();
      navigate("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-rose-500">StayNest</span>
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <Link
              to="/account"
              className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
            >
              {user.name}
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full bg-rose-500 px-4 py-2 text-sm text-white"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="rounded-full border px-4 py-2 text-sm hover:shadow-md"
          >
            Log in
          </Link>
        )}
      </div>
    </header>
  );
}