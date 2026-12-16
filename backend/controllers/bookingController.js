const Booking = require("../model/booking.js");
const sendEmail = require("../utils/sendEmail.js");

const createBooking = async (req, res) => {
  try {
    const { hotelId, checkInDate, checkOutDate, numberOfGuests, totalPrice } = req.body;
    const booking = new Booking({
      user: req.user._id,
      bookings: [{ hotel: hotelId, checkInDate, checkOutDate, numberOfGuests, totalPrice }],
      totalPrice,
    });
    const savedBooking = await booking.save();
    
    try {
      await sendEmail(
        req.user.email,
        "Booking Confirmation",
        `Your hotel booking is confirmed.\nHotel ID: ${hotelId}\nCheck-in Date: ${checkInDate}\nCheck-out Date: ${checkOutDate}\nTotal Amount: ${totalPrice}`
      );
    } catch (emailError) {
      console.error("Booking saved, but confirmation email failed:", emailError.message);
    }

    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookingsById = async (req, res) => {
try {
    const bookings = await Booking.find({ user: req.user._id }).populate('bookings.hotel');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('bookings.hotel').populate('user');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    booking.status = req.body.status;
    const updatedBooking = await booking.save();
    res.status(200).json(updatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    await booking.deleteOne();
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getBookings, getMyBookingsById, updateBooking, deleteBooking };
