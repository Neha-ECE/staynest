const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.isLoggedIn = async (req, res, next) => {
    const token =
        req.cookies?.token ||
        req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Login first to access this page",
        });
    }

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }

    try {
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists. Please login again",
            });
        }

        req.user = user;
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Server error while checking login",
        });
    }

    next();
};
