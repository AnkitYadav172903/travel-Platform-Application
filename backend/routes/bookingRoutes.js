const express = require("express");
const protect = require("../middleware/authMiddleware.js");
const admin = require("../middleware/adminMiddleare.js");
const { createBooking, getBookings, getMyBookingsById, updateBooking, deleteBooking } = require("../controllers/bookingController.js");

const router = express.Router();

router.route("/").post(protect, createBooking).get(protect, admin, getBookings);
router.route("/mybookings").get(protect, getMyBookingsById);
router.route("/:id/status").put(protect, admin, updateBooking).delete(protect, admin, deleteBooking);

module.exports = router;
