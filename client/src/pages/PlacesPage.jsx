import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

axios.defaults.withCredentials = true;

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800";

export default function PlacesPage() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPlaces = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await axios.get(`${API_URL}/places/user-places`);
      setPlaces(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load your properties."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlaces();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/places/delete-place/${id}`);
      setPlaces((previous) => previous.filter((place) => place._id !== id));
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete the property."
      );
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.heading}>My Properties</h1>
          <p style={styles.subtitle}>
            Manage your listed properties in one place.
          </p>
        </div>

        <Link to="/account/places/new" style={styles.addButton}>
          + Add New Property
        </Link>
      </div>

      <div style={styles.summary}>
        <div style={styles.summaryCard}>
          <h2>{places.length}</h2>
          <p>Total Properties</p>
        </div>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {loading && <p>Loading your properties...</p>}

      {!loading && !error && places.length === 0 && (
        <div style={styles.empty}>
          <h2>No properties found</h2>
          <p>You have not added any properties yet.</p>
          <Link to="/account/places/new" style={styles.addButton}>
            Add Your First Property
          </Link>
        </div>
      )}

      <div style={styles.grid}>
        {places.map((place) => (
          <div key={place._id} style={styles.card}>
            <img
              src={place.photos?.[0] || FALLBACK_IMAGE}
              alt={place.title}
              style={styles.image}
            />

            <div style={styles.cardContent}>
              <div style={styles.titleRow}>
                <h2 style={styles.title}>{place.title}</h2>
                <span style={styles.status}>Active</span>
              </div>

              <p style={styles.address}>📍 {place.address}</p>

              <div style={styles.details}>
                <span>👥 {place.maxGuest} guests</span>
                <span>
                  <strong>₹{place.price}</strong> / night
                </span>
              </div>

              <div style={styles.actions}>
                <Link to={`/place/${place._id}`} style={styles.viewButton}>
                  View Property
                </Link>

                <Link
                  to={`/account/places/edit/${place._id}`}
                  style={styles.editButton}
                  >
                  Edit
                </Link>

                <button
                 onClick={() => handleDelete(place._id)}
                 style={styles.deleteButton}
                >
                 Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 24px",
    fontFamily: "Arial, sans-serif",
    color: "#222",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
  },
  heading: { fontSize: "32px", margin: "0 0 8px" },
  subtitle: { color: "#777", margin: 0 },
  addButton: {
    backgroundColor: "#ff385c",
    color: "#fff",
    padding: "12px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    display: "inline-block",
  },
  summary: { display: "flex", gap: "20px", marginBottom: "35px" },
  summaryCard: {
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "12px",
    padding: "20px 30px",
    minWidth: "150px",
  },
  error: {
    color: "#d93025",
    background: "#fdecea",
    padding: "12px",
    borderRadius: "8px",
  },
  empty: {
    textAlign: "center",
    padding: "60px 20px",
    border: "1px dashed #ccc",
    borderRadius: "12px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  },
  card: {
    border: "1px solid #eee",
    borderRadius: "14px",
    overflow: "hidden",
    backgroundColor: "#fff",
    boxShadow: "0 3px 12px rgba(0,0,0,0.06)",
  },
  image: { width: "100%", height: "210px", objectFit: "cover" },
  cardContent: { padding: "18px" },
  titleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "10px",
  },
  title: { fontSize: "19px", margin: "0 0 10px" },
  status: {
    backgroundColor: "#e6f7ed",
    color: "#168044",
    padding: "5px 9px",
    borderRadius: "20px",
    fontSize: "12px",
  },
  address: { color: "#777", fontSize: "14px" },
  details: {
    display: "flex",
    justifyContent: "space-between",
    margin: "18px 0",
    fontSize: "14px",
  },
  actions: { display: "flex", gap: "10px" },
  viewButton: {
    flex: 1,
    textAlign: "center",
    backgroundColor: "#222",
    color: "#fff",
    padding: "10px",
    borderRadius: "7px",
    textDecoration: "none",
    fontSize: "14px",
  },
    editButton: {
    backgroundColor: "#fff",
    color: "#222",
    border: "1px solid #222",
    padding: "10px 14px",
    borderRadius: "7px",
    textDecoration: "none",
    fontSize: "14px",
  },
  deleteButton: {
    backgroundColor: "#fff",
    color: "#e53935",
    border: "1px solid #e53935",
    padding: "10px 14px",
    borderRadius: "7px",
    cursor: "pointer",
  },
};