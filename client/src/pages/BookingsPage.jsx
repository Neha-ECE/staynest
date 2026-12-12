import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

axios.defaults.withCredentials = true;

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBookings = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await axios.get(`${API_URL}/bookings/bookings`);
        setBookings(data.booking || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Could not load bookings. Please log in again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  const formatDate = (value) =>
    new Date(value).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>My Bookings</h1>
        <p>Your reservations from the database.</p>
      </header>

      {loading && <p>Loading bookings...</p>}

      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && bookings.length === 0 && (
        <div style={styles.empty}>
          <h2>No bookings yet</h2>
          <p>Book a place to see it here.</p>
          <Link to="/" style={styles.exploreButton}>
            Explore places
          </Link>
        </div>
      )}

      <div style={styles.bookingList}>
        {bookings.map((booking) => {
          const place = booking.place || {};

          return (
            <article key={booking._id} style={styles.card}>
              <img
                src={place.photos?.[0] || FALLBACK_IMAGE}
                alt={place.title || "Place"}
                style={styles.image}
              />

              <div style={styles.details}>
                <h2>{place.title || "Place"}</h2>
                <p style={styles.location}>{place.address}</p>

                <p>
                  <strong>Check-in:</strong> {formatDate(booking.checkIn)}
                </p>
                <p>
                  <strong>Check-out:</strong> {formatDate(booking.checkOut)}
                </p>
                <p>
                  <strong>Guests:</strong> {booking.numOfGuests}
                </p>
                <p>
                  <strong>Guest name:</strong> {booking.name}
                </p>

                <p style={styles.price}>
                  ₹{Number(booking.price).toLocaleString("en-IN")}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1100px",
    margin: "auto",
    padding: "35px 20px",
    fontFamily: "Arial, sans-serif",
    color: "#222",
  },
  header: { marginBottom: "25px" },
  error: {
    color: "#d93025",
    background: "#fdecea",
    padding: "12px",
    borderRadius: "8px",
  },
  empty: { textAlign: "center", padding: "70px 20px" },
  exploreButton: {
    display: "inline-block",
    background: "#ff385c",
    color: "#fff",
    padding: "12px 22px",
    borderRadius: "8px",
    textDecoration: "none",
  },
  bookingList: { display: "grid", gap: "25px" },
  card: {
    display: "flex",
    gap: "22px",
    border: "1px solid #eee",
    borderRadius: "15px",
    padding: "15px",
    flexWrap: "wrap",
  },
  image: {
    width: "280px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "12px",
  },
  details: { flex: 1, minWidth: "230px" },
  location: { color: "#717171" },
  price: { fontWeight: "bold", fontSize: "18px" },
};
