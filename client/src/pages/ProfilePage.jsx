import { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "../providers/UserProvider.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function ProfilePage() {
  const { user, login } = useUser();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // fill the form with the logged-in user's data
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const { data } = await axios.put(`${API_URL}/user/update-user`, {
        name,
        email,
      });

      // save the updated user in the shared state
      login(data.user);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update profile");
    }
  };

  if (!user) {
    return (
      <div style={styles.page}>
        <p>Please log in to see your profile.</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.avatar}>
            {(name || "U").charAt(0).toUpperCase()}
          </div>
          <h1 style={styles.heading}>My Profile</h1>
          <p style={styles.subtitle}>Manage your account details.</p>
        </div>

        {message && <div style={styles.success}>{message}</div>}
        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.sectionHeading}>Personal Information</h2>

          <label style={styles.label}>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />

          <label style={styles.label}>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Save Changes
          </button>
        </form>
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
  },
  container: { maxWidth: "650px", margin: "0 auto" },
  header: { textAlign: "center", marginBottom: "30px" },
  avatar: {
    width: "85px",
    height: "85px",
    borderRadius: "50%",
    backgroundColor: "#ff385c",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "36px",
    fontWeight: "bold",
    margin: "0 auto 15px",
  },
  heading: { fontSize: "30px", margin: "10px 0", color: "#222" },
  subtitle: { color: "#777", fontSize: "14px" },
  success: {
    backgroundColor: "#e6f7ed",
    color: "#168044",
    padding: "13px",
    borderRadius: "8px",
    marginBottom: "20px",
    textAlign: "center",
  },
  error: {
    backgroundColor: "#fdecea",
    color: "#d93025",
    padding: "13px",
    borderRadius: "8px",
    marginBottom: "20px",
    textAlign: "center",
  },
  form: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 3px 15px rgba(0,0,0,0.06)",
  },
  sectionHeading: { fontSize: "19px", color: "#222", margin: "10px 0 20px" },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#444",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "18px",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "13px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#ff385c",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },
};
