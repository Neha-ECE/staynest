
const express = require('express');
const router = express.Router();

const { isLoggedIn } = require('../middleware/user');

const {
    createBookings,
    getBookings,
} = require('../controllers/bookingController');

// Protected routes (user must be logged in)

router.route('/create-booking').post(isLoggedIn, createBookings);

router.route('/bookings').get(isLoggedIn, getBookings);

module.exports = router;
