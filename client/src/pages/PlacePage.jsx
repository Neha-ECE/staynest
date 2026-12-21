import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useUser } from "../providers/UserProvider.jsx";

const API_URL = import.meta.env.VITE_API_URL|| "http://localhost:8000";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200";

const perkLabels = {
  wifi: "📶 Free Wi-Fi",
  ac: "❄️ Air conditioning",
  pool: "🏊 Swimming pool",
  parking: "🚗 Free parking",
  kitchen: "🍳 Kitchen",
  tv: "📺 TV",
};

export default function PlacePage() {
  const { id } = useParams();
  const { user } = useUser();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [booking, setBooking] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");

  // load the place from the database
  useEffect(() => {
    const loadPlace = async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await axios.get(`${API_URL}/places/${id}`);
        setPlace(data.place);
      } catch (err) {
        console.log("Place load error:", err.response?.status, err.response?.data || err.message);
        setError("Place not found.");
      } finally {
        setLoading(false);
      }
    };

    loadPlace();
  }, [id]);

  // fill the guest name from the logged-in user
  useEffect(() => {
    if (user) setName(user.name || "");
  }, [user]);

  // number of nights between the two dates
  const nights =
    checkIn && checkOut
      ? Math.round(
          (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
        )
      : 0;

  const totalPrice = nights > 0 && place ? nights * place.price : 0;


    // today's date in YYYY-MM-DD, so past dates cannot be picked
  const todayStr = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];


  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingMessage("");
    setBookingError("");

    if (!user) {
      setBookingError("Please log in before booking.");
      return;
    }

    if (!checkIn || !checkOut) {
      setBookingError("Please choose check-in and check-out dates.");
      return;
    }

    if (nights <= 0) {
      setBookingError("Check-out must be after check-in.");
      return;
    }

    if (!name || !phone) {
      setBookingError("Please enter your name and phone number.");
      return;
    }

    try {
      setBooking(true);

      await axios.post(
        `${API_URL}/bookings/create-booking`,
        {
          place: place._id,
          checkIn,
          checkOut,
          numOfGuests: guests,
          name,
          phone,
          price: totalPrice,
        },
        { withCredentials: true }
      );

      setBookingMessage("Booking confirmed!");
      setCheckIn("");
      setCheckOut("");
      setPhone("");
    } catch (err) {
      setBookingError(
        err.response?.data?.message || "Booking failed. Try again."
      );
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <p style={styles.page}>Loading place...</p>;
  if (error) return <p style={styles.page}>{error}</p>;
  if (!place) return null;

  return (
    <div style={styles.page}>
      <img
        src={place.photos?.[0] || FALLBACK_IMAGE}
        alt={place.title}
        style={styles.image}
      />

      <h1 style={styles.title}>{place.title}</h1>
      <p style={styles.address}>{place.address}</p>

      <div style={styles.layout}>
        <div style={styles.details}>
          <h2 style={styles.section}>About this place</h2>
          <p style={styles.text}>{place.description}</p>

          <h2 style={styles.section}>What this place offers</h2>
          <ul style={styles.list}>
            {(place.perks || []).map((perk) => (
              <li key={perk}>{perkLabels[perk] || perk}</li>
            ))}
          </ul>

          {place.extraInfo && (
            <>
              <h2 style={styles.section}>Good to know</h2>
              <p style={styles.text}>{place.extraInfo}</p>
            </>
          )}
        </div>

        <form onSubmit={handleBooking} style={styles.card}>
          <p style={styles.price}>
            <strong>₹{place.price}</strong> / night
          </p>

          <label style={styles.label}>Check-in</label>
          <input
            type="date"
            min={todayStr}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Check-out</label>
            <input
              type="date"
              min={checkIn || todayStr}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              style={styles.input}
            />

          <label style={styles.label}>Guests</label>
          <input
            type="number"
            min="1"
            max={place.maxGuest || 10}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            style={styles.input}
          />

          <label style={styles.label}>Your name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Phone number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit phone number"
            style={styles.input}
          />

          {nights > 0 && (
            <p style={styles.total}>
              {nights} night{nights > 1 ? "s" : ""} · Total ₹{totalPrice}
            </p>
          )}

          {bookingError && <p style={styles.error}>{bookingError}</p>}
          {bookingMessage && <p style={styles.success}>{bookingMessage}</p>}

          <button type="submit" disabled={booking} style={styles.button}>
            {booking ? "Booking..." : "Reserve"}
          </button>

          <p style={styles.note}>You won't be charged yet.</p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "30px 20px",
    fontFamily: "Arial, sans-serif",
  },
  image: {
    width: "100%",
    height: "380px",
    objectFit: "cover",
    borderRadius: "16px",
  },
  title: { fontSize: "28px", margin: "20px 0 5px" },
  address: { color: "#717171", marginBottom: "25px" },
  layout: {
    display: "flex",
    gap: "40px",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },
  details: { flex: "1 1 400px" },
  section: { fontSize: "20px", margin: "25px 0 10px" },
  text: { color: "#444", lineHeight: 1.6 },
  list: { color: "#444", lineHeight: 2, paddingLeft: "20px" },
  card: {
    flex: "0 0 340px",
    border: "1px solid #ddd",
    borderRadius: "14px",
    padding: "24px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    boxSizing: "border-box",
  },
  price: { fontSize: "18px", marginBottom: "15px" },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: "bold",
    margin: "10px 0 5px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "14px",
  },
  total: { marginTop: "15px", fontWeight: "bold" },
  error: {
    color: "#d93025",
    background: "#fdecea",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "13px",
    marginTop: "12px",
  },
  success: {
    color: "#168044",
    background: "#e6f7ed",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "13px",
    marginTop: "12px",
  },
  button: {
    width: "100%",
    padding: "13px",
    marginTop: "15px",
    background: "#ff385c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  note: { textAlign: "center", color: "#777", fontSize: "12px", marginTop: "10px" },
};