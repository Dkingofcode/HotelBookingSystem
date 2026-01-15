const express = require("express");
const router = express.Router();
const { createBooking, getUserBookings } = require("../controllers/booking.controller");

// Middleware to protect routes
const protect = (req, res, next) => {
    next();
};


// Create a new booking
router.post('/', protect, createBooking);

// Get all bookings for a user 
router.get('/:userId', protect, getUserBookings);

module.exports = router;