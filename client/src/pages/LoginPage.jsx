import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../providers/UserProvider.jsx";

axios.defaults.withCredentials = true;

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function LoginPage() {
  const navigate = useNavigate();
  const { user, login } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(`${API_URL}/user/login`, {
        email,
        password,
      });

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

  // already logged in: show the name instead of the form
  if (user) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.logo}>airbnb</div>

          <h1 style={styles.heading}>Welcome back, {user.name}!</h1>
          <p style={styles.subtitle}>You are logged in as {user.email}.</p>

          <Link to="/account" style={styles.loginButton}>
            Go to my account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>airbnb</div>

        <h1 style={styles.heading}>Welcome back</h1>
        <p style={styles.subtitle}>Log in to continue your journey.</p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <div style={styles.passwordBox}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.passwordInput}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={styles.showButton}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && (
            <p style={styles.message} role="alert">
              {error}
            </p>
          )}

          <button type="submit" style={styles.loginButton} disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p style={styles.registerText}>
          Don't have an account?{" "}
          <a href="/register" style={styles.registerLink}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px 15px",
    background: "#f7f7f7",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "430px",
    background: "#fff",
    padding: "35px",
    borderRadius: "15px",
    border: "1px solid #eee",
  },
  logo: {
    color: "#ff385c",
    fontSize: "28px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "25px",
  },
  heading: { fontSize: "26px", marginBottom: "8px", textAlign: "center" },
  subtitle: { textAlign: "center", color: "#717171", marginBottom: "30px" },
  label: {
    display: "block",
    fontWeight: "bold",
    fontSize: "14px",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "15px",
  },
  passwordBox: {
    display: "flex",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "20px",
    overflow: "hidden",
  },
  passwordInput: {
    flex: 1,
    minWidth: 0,
    padding: "14px",
    border: "none",
    outline: "none",
    fontSize: "15px",
  },
  showButton: {
    border: "none",
    background: "#fff",
    color: "#ff385c",
    padding: "0 12px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  message: { color: "#d93025", fontSize: "13px", lineHeight: 1.5 },
  loginButton: {
    display: "block",
    width: "100%",
    padding: "14px",
    background: "#ff385c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    textAlign: "center",
    textDecoration: "none",
    boxSizing: "border-box",
  },
  registerText: { textAlign: "center", marginTop: "25px", fontSize: "14px" },
  registerLink: {
    color: "#ff385c",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default LoginPage;