const Booking = require("../model/booking.js");
const User = require("../model/User.js");
const Hotel = require("../model/hotel.js");

const getAdminStats = async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments({});
    const totalUsers = await User.countDocuments({});
    const totalHotels = await Hotel.countDocuments({});

    const bookings = await Booking.find({}).populate('bookings.hotel').populate('user');
    const totalRevenue = bookings.reduce(
      (total, booking) => total + booking.bookings.reduce((sum, item) => sum + item.totalPrice, 0),
      0
    );

    res.status(200).json({
      totalBookings,
      totalUsers,
      totalHotels,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAdminStats,};
