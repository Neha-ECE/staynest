
import { useState } from "react";

export default function SingleBookedPlace() {
  const [booking, setBooking] = useState({
    id: "BK1025",
    placeName: "Beautiful Beach House",
    location: "Goa, India",
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000",
    checkIn: "2026-12-15",
    checkOut: "2026-12-18",
    guests: 2,
    nights: 3,
    pricePerNight: 2500,
    status: "Confirmed",
  });

  const [cancelled, setCancelled] = useState(false);

  const totalPrice = booking.nights * booking.pricePerNight;

  const handleCancelBooking = () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (confirmCancel) {
      setCancelled(true);
      setBooking((previousBooking) => ({
        ...previousBooking,
        status: "Cancelled",
      }));
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <a href="/account/bookings" style={styles.backLink}>
          ← Back to My Bookings
        </a>

        <div style={styles.header}>
          <div>
            <h1 style={styles.heading}>Booking Details</h1>
            <p style={styles.subtitle}>
              View information about your reservation.
            </p>
          </div>

          <span
            style={{
              ...styles.status,
              ...(cancelled ? styles.cancelledStatus : {}),
            }}
          >
            {booking.status}
          </span>
        </div>

        <div style={styles.card}>
          <img
            src={booking.image}
            alt={booking.placeName}
            style={styles.image}
          />

          <div style={styles.content}>
            <h2 style={styles.placeName}>{booking.placeName}</h2>
            <p style={styles.location}>📍 {booking.location}</p>

            <div style={styles.bookingId}>
              Booking ID: <strong>{booking.id}</strong>
            </div>

            <hr style={styles.divider} />

            <h3 style={styles.sectionHeading}>Your Trip Details</h3>

            <div style={styles.detailsGrid}>
              <div style={styles.detail}>
                <span style={styles.label}>Check-in</span>
                <strong>{booking.checkIn}</strong>
              </div>

              <div style={styles.detail}>
                <span style={styles.label}>Check-out</span>
                <strong>{booking.checkOut}</strong>
              </div>

              <div style={styles.detail}>
                <span style={styles.label}>Guests</span>
                <strong>{booking.guests} Guests</strong>
              </div>

              <div style={styles.detail}>
                <span style={styles.label}>Duration</span>
                <strong>{booking.nights} Nights</strong>
              </div>
            </div>

            <hr style={styles.divider} />

            <h3 style={styles.sectionHeading}>Price Details</h3>

            <div style={styles.priceRow}>
              <span>
                ₹{booking.pricePerNight} × {booking.nights} nights
              </span>
              <span>₹{totalPrice}</span>
            </div>

            <div style={styles.totalRow}>
              <strong>Total Price</strong>
              <strong>₹{totalPrice}</strong>
            </div>

            {!cancelled && (
              <button
                onClick={handleCancelBooking}
                style={styles.cancelButton}
              >
                Cancel Booking
              </button>
            )}

            {cancelled && (
              <div style={styles.cancelMessage}>
                This booking has been cancelled.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f7f7f7",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
    color: "#222",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  backLink: {
    display: "inline-block",
    color: "#555",
    textDecoration: "none",
    marginBottom: "25px",
    fontSize: "14px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "25px",
  },
  heading: {
    fontSize: "30px",
    margin: "0 0 8px",
  },
  subtitle: {
    color: "#777",
    margin: 0,
  },
  status: {
    backgroundColor: "#e6f7ed",
    color: "#168044",
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
  },
  cancelledStatus: {
    backgroundColor: "#ffe8e8",
    color: "#c62828",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 3px 15px rgba(0,0,0,0.06)",
  },
  image: {
    width: "100%",
    height: "350px",
    objectFit: "cover",
    display: "block",
  },
  content: {
    padding: "28px",
  },
  placeName: {
    fontSize: "25px",
    margin: "0 0 8px",
  },
  location: {
    color: "#777",
    marginBottom: "15px",
  },
  bookingId: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "20px",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #eee",
    margin: "22px 0",
  },
  sectionHeading: {
    fontSize: "18px",
    marginBottom: "18px",
  },
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "22px",
  },
  detail: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "13px",
    color: "#888",
  },
  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "18px",
    color: "#666",
    fontSize: "14px",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    borderTop: "1px solid #eee",
    paddingTop: "18px",
    fontSize: "18px",
  },
  cancelButton: {
    width: "100%",
    padding: "13px",
    marginTop: "25px",
    backgroundColor: "#fff",
    color: "#e53935",
    border: "1px solid #e53935",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  cancelMessage: {
    marginTop: "25px",
    padding: "14px",
    backgroundColor: "#ffe8e8",
    color: "#c62828",
    borderRadius: "8px",
    textAlign: "center",
  },
};
