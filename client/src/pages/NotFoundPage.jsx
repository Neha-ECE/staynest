
import React from "react";

function NotFoundPage() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.errorCode}>404</div>

        <h1 style={styles.heading}>
          Oops! Page not found
        </h1>

        <p style={styles.description}>
          The page you are looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </p>

        <div style={styles.illustration}>
          <span>🏡</span>
          <span>🔍</span>
        </div>

        <a href="/" style={styles.homeButton}>
          Back to Home
        </a>

        <p style={styles.helpText}>
          Need help? We are here to make your journey easier.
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
    padding: "30px 20px",
    background: "#fff",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
  },

  content: {
    maxWidth: "550px",
  },

  errorCode: {
    fontSize: "110px",
    fontWeight: "bold",
    color: "#ff385c",
    lineHeight: 1.2,
  },

  heading: {
    fontSize: "30px",
    margin: "15px 0",
    color: "#222",
  },

  description: {
    color: "#717171",
    fontSize: "16px",
    lineHeight: 1.7,
    marginBottom: "25px",
  },

  illustration: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    fontSize: "65px",
    margin: "30px 0",
  },

  homeButton: {
    display: "inline-block",
    background: "#ff385c",
    color: "#fff",
    padding: "14px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  helpText: {
    marginTop: "30px",
    color: "#999",
    fontSize: "13px",
  },
};

export default NotFoundPage;
