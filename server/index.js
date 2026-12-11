require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const cookieSession = require("cookie-session");
const cloudinary = require("cloudinary").v2;
const connectWithDB = require("./config/db");

// Connect with database
connectWithDB();

// Cloudinary configurations
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const app = express();
const PORT = process.env.PORT || 8000;
app.set("trust proxy", 1);
const isProduction = process.env.NODE_ENV === "production";

if (isProduction) {
    app.set("trust proxy", 1);
}

// CORS must come before the routes
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json());
app.use(cookieParser());

app.use(
    cookieSession({
        name: "session",
        maxAge: Number(process.env.COOKIE_TIME || 7) * 24 * 60 * 60 * 1000,
        keys: [process.env.SESSION_SECRET],
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        httpOnly: true,
    })
);

// Routes come last, after CORS and the middleware
app.use("/", require("./routes"));

const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

server.on("error", (err) => {
    console.log("Error while starting the server:", err);
});

module.exports = app;