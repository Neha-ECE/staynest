const Place = require("../models/Place");

const Booking = require("../models/Booking");

// Add a new place
exports.addPlace = async (req, res) => {
    try {
        const {
            title,
            address,
            addedPhotos,
            description,
            perks,
            extraInfo,
            maxGuests,
            price,
        } = req.body;

        const place = await Place.create({
            owner: req.user._id,
            title,
            address,
            photos: addedPhotos,
            description,
            perks,
            extraInfo,
            maxGuest: maxGuests, // model field is maxGuest
            price,
        });

        res.status(201).json({ place });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Return the places of the logged-in user
exports.userPlaces = async (req, res) => {
    try {
        const places = await Place.find({ owner: req.user._id });
        res.status(200).json(places);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Update a place (only the owner can update)
exports.updatePlace = async (req, res) => {
    try {
        const { id } = req.params;

        const place = await Place.findById(id);

        if (!place) {
            return res.status(404).json({ message: "Place not found" });
        }

        if (place.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        const {
            title,
            address,
            addedPhotos,
            description,
            perks,
            extraInfo,
            maxGuests,
            price,
        } = req.body;

        // only change the fields that were sent
        if (title !== undefined) place.title = title;
        if (address !== undefined) place.address = address;
        if (addedPhotos !== undefined) place.photos = addedPhotos;
        if (description !== undefined) place.description = description;
        if (perks !== undefined) place.perks = perks;
        if (extraInfo !== undefined) place.extraInfo = extraInfo;
        if (maxGuests !== undefined) place.maxGuest = maxGuests;
        if (price !== undefined) place.price = price;

        await place.save();

        res.status(200).json({ message: "Place updated", place });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Return all places in the DB
exports.getPlaces = async (req, res) => {
    try {
        const places = await Place.find();
        res.status(200).json(places);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Delete a place (only the owner can delete)
exports.deletePlace = async (req, res) => {
    try {
        const { id } = req.params;

        const place = await Place.findById(id);

        if (!place) {
            return res.status(404).json({ message: "Place not found" });
        }

        if (place.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        // do not delete a place that still has upcoming bookings
        const upcoming = await Booking.findOne({
            place: id,
            checkOut: { $gt: new Date() },
        });

        if (upcoming) {
            return res.status(400).json({
                message: "This place has upcoming bookings and cannot be deleted",
            });
        }

        await Booking.deleteMany({ place: id });
        await place.deleteOne();

        res.status(200).json({ message: "Place deleted" });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Return a single place by ID
exports.singlePlace = async (req, res) => {
    try {
        const { id } = req.params;

        const place = await Place.findById(id);

        if (!place) {
            return res.status(404).json({ message: "Place not found" });
        }

        res.status(200).json({ place });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Search places by address (case-insensitive)
exports.searchPlaces = async (req, res) => {
    try {
        const searchword = (req.params.key || "").trim();

        if (searchword === "") {
            return res.status(200).json(await Place.find());
        }

        const matches = await Place.find({
            address: { $regex: searchword, $options: "i" },
        });

        res.status(200).json(matches);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

