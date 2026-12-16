import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../../providers/UserProvider.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const itemClass = "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100";

export default function Header() {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // close the menu when the page changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // close the menu when the user clicks outside of it
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get(`${API_URL}/user/logout`, { withCredentials: true });
    } catch (err) {
      console.log("Logout request failed:", err);
    } finally {
      logout();
      setOpen(false);
      navigate("/");
    }
  };

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "";

  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <svg
           xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           strokeWidth="2"
           strokeLinecap="round"
           strokeLinejoin="round"
           className="h-8 w-8 text-rose-500"
          >
          <path d="M3 11l9-8 9 8" />
          <path d="M5 10v10h14V10" />
          <path d="M9 20v-6h6v6" />
          </svg>
        <span className="text-2xl font-bold text-rose-500">StayNest</span>
        </Link>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex items-center gap-3 rounded-full border px-3 py-2 hover:shadow-md"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5 text-gray-700"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-sm font-semibold text-white">
              {user ? initial : "?"}
            </span>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border bg-white py-2 shadow-lg">
              <Link to="/" className={itemClass}>
                Home
              </Link>

              {user ? (
                <>
                  <Link to="/account/places/new" className={itemClass}>
                    + Add place
                  </Link>
                  <Link to="/account/places" className={itemClass}>
                    My places
                  </Link>
                  <Link to="/account/bookings" className={itemClass}>
                    My bookings
                  </Link>
                  <Link to="/account" className={itemClass}>
                    Profile ({user.name})
                  </Link>

                  <div className="my-2 border-t" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`${itemClass} w-full text-left`}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className={itemClass}>
                    Log in
                  </Link>
                  <Link to="/register" className={itemClass}>
                    Sign up
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}