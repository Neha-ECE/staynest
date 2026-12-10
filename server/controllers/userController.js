const User = require("../models/User");
const cloudinary = require("cloudinary").v2;
const cookieToken = require("../utils/cookieToken");

// Register a new user
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required",
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already registered",
            });
        }

        // the model hashes the password before saving
        const user = await User.create({ name, email, password });

        cookieToken(user, res);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Login an existing user
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Email or password is incorrect",
            });
        }

        const isMatch = await user.isValidatedPassword(password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Email or password is incorrect",
            });
        }

        cookieToken(user, res);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Login or register with Google
exports.googleLogin = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required",
            });
        }

        let user = await User.findOne({ email });

        if (!user) {
            // random password, the model hashes it before saving
            user = await User.create({
                name,
                email,
                password: Math.random().toString(36).slice(-12),
            });
        }

        cookieToken(user, res);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Upload a profile picture to Cloudinary
exports.uploadPicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No picture was sent",
            });
        }

        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "Airbnb/Users",
        });

        res.status(200).json(result.secure_url);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Update the logged-in user's details
exports.updateUserDetails = async (req, res) => {
    try {
        const { name, password, picture } = req.body;

        // use the logged-in user, not the email sent in the body
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (name) user.name = name;
        if (password) user.password = password;
        if (picture) user.picture = picture;

        const updatedUser = await user.save();

        cookieToken(updatedUser, res);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Logout the user by clearing the cookie
exports.logout = async (req, res) => {
    res.cookie("token", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    res.status(200).json({
        success: true,
        message: "Logged out",
    });
};