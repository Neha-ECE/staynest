import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useUser } from "../providers/UserProvider.jsx";

axios.defaults.withCredentials = true;

const API_URL = import.meta.env.vite_api_url || "http://localhost:8000";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useUser();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(`${API_URL}/user/register`, {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      // save the new user in the shared provider, so the header and profile update
      login(data.user);

      navigate("/account");
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>airbnb</div>

        <h1 style={styles.heading}>Create an Account</h1>

        <p style={styles.subtitle}>
          Join us and discover amazing places to stay.
        </p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            style={styles.input}
            required
          />

          <label style={styles.label}>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={styles.input}
            required
          />

          <label style={styles.label}>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            style={styles.input}
            required
          />

          <label style={styles.label}>Confirm Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            style={styles.input}
            required
          />

          <label style={styles.showPassword}>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
            />
            Show passwords
          </label>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <a href="/login" style={styles.link}>
            Login
          </a>
        </p>

        <p style={styles.terms}>
          By creating an account, you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f7f7f7",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "35px 20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "430px",
    backgroundColor: "#fff",
    padding: "32px",
    borderRadius: "14px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    boxSizing: "border-box",
  },
  logo: {
    color: "#ff385c",
    fontSize: "27px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "20px",
  },
  heading: {
    fontSize: "25px",
    textAlign: "center",
    color: "#222",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#777",
    textAlign: "center",
    fontSize: "14px",
    marginBottom: "25px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "bold",
    color: "#444",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "18px",
  },
  showPassword: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "13px",
    color: "#555",
    marginBottom: "20px",
    cursor: "pointer",
  },
  button: {
    width: "100%",
    padding: "13px",
    backgroundColor: "#ff385c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    backgroundColor: "#ffe8e8",
    color: "#c62828",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "15px",
    fontSize: "13px",
  },
  loginText: {
    textAlign: "center",
    fontSize: "14px",
    marginTop: "22px",
    color: "#555",
  },
  link: {
    color: "#ff385c",
    fontWeight: "bold",
    textDecoration: "none",
  },
  terms: {
    textAlign: "center",
    color: "#999",
    fontSize: "11px",
    marginTop: "20px",
    lineHeight: "1.6",
  },
};