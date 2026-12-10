const Booking = require("../models/Booking");
const Place = require("../models/Place");

// Create a booking (with availability check)
exports.createBookings = async (req, res) => {
    try {
        const { place, checkIn, checkOut, numOfGuests, name, phone, price } = req.body;

        if (!place || !checkIn || !checkOut) {
            return res.status(400).json({ message: "Place, check-in and check-out are required" });
        }

        const start = new Date(checkIn);
        const end = new Date(checkOut);

        if (isNaN(start) || isNaN(end) || end <= start) {
            return res.status(400).json({ message: "Check-out must be after check-in" });
        }

        const placeExists = await Place.findById(place);
        if (!placeExists) {
            return res.status(404).json({ message: "Place not found" });
        }
        if (Number(numOfGuests) > placeExists.maxGuest) {
            return res.status(400).json({
            message: `Maximum ${placeExists.maxGuest} guests allowed`,
        });
    }

        // overlap rule: existing booking clashes if its check-in is before our check-out
        // AND its check-out is after our check-in
        const clash = await Booking.findOne({
            place,
            checkIn: { $lt: end },
            checkOut: { $gt: start },
        });

        if (clash) {
            return res.status(409).json({ message: "These dates are already booked" });
        }

        const booking = await Booking.create({
            user: req.user._id,
            place,
            checkIn: start,
            checkOut: end,
            numOfGuests,
            name,
            phone,
            price,
        });

        res.status(201).json({ booking });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Return the logged-in user's bookings
exports.getBookings = async (req, res) => {
    try {
        const booking = await Booking.find({ user: req.user._id }).populate("place");
        res.status(200).json({ booking, success: true });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};