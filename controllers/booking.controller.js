const Booking = require("../models/Booking");

// Create a new booking
const createBooking = async (req, res) => {
    const { userId, hotelName, roomType, checkInDate, checkOutDate } = req.body;

    try{
        const booking = new Booking({
            user: userId,
            hotelName,
            roomType,
            checkInDate,
            checkOutDate,
        });

        await booking.save();

        res.status(201).json(booking);
    }catch(error){
        res.status(500).json({ message: "Server error", });
    }
};

// Get all bookings for a user
const getUserBookings = async (req, res) => {
    const { userId} = req.params;

    try{
        const bookings = await Booking.find({ user: userId }).populate('user', 'name email');
        res.json(bookings);
    }catch(error){
      res.status(500).json({ message: "Server error" });       
    }
};

module.exports = { createBooking, getUserBookings };