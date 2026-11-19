const express = require("express");
const router = express.Router();
const fs = require("fs");
const os = require("os");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { isLoggedIn } = require("../middleware/user");

const upload = multer({
    dest: os.tmpdir(),
    limits: { fileSize: 5 * 1024 * 1024, files: 10 }, // 5 MB each, 10 files
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    },
});

router.get("/", (req, res) => {
    res.status(200).json({
        greeting: "Hello from airbnb-clone api",
    });
});

// upload photo using image url (login required)
router.post("/upload-by-link", isLoggedIn, async (req, res) => {
    try {
        const { link } = req.body;

        if (!link) {
            return res.status(400).json({ message: "Image link is required" });
        }

        let parsed;
        try {
            parsed = new URL(link);
        } catch {
            return res.status(400).json({ message: "Invalid link" });
        }
        if (!["http:", "https:"].includes(parsed.protocol)) {
            return res.status(400).json({ message: "Link must start with http or https" });
        }

        const result = await cloudinary.uploader.upload(link, {
            folder: "Airbnb/Places",
        });

        res.json(result.secure_url);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Image upload failed" });
    }
});

// upload photo using file (login required)
router.post("/upload", isLoggedIn, upload.array("photos", 10), async (req, res) => {
    const files = req.files || [];

    try {
        if (files.length === 0) {
            return res.status(400).json({ message: "No photos were sent" });
        }

        const uploadedFiles = await Promise.all(
            files.map(async (file) => {
                const result = await cloudinary.uploader.upload(file.path, {
                    folder: "Airbnb/Places",
                });
                return result.secure_url;
            })
        );

        res.json(uploadedFiles);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Image upload failed" });
    } finally {
        // delete temp files, whether the upload worked or not
        files.forEach((file) => fs.unlink(file.path, () => {}));
    }
});

router.use("/user", require("./user"));
router.use("/places", require("./place"));
router.use("/bookings", require("./booking"));

// handles Multer errors (big file, wrong type)
// must stay at the bottom, after all routes
router.use((err, req, res, next) => {
    if (err) {
        return res.status(400).json({ message: err.message });
    }
    next();
});

module.exports = router;