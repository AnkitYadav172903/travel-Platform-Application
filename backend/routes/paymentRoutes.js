const express = require("express");
const protect = require("../middleware/authMiddleware.js");
const { createdBooking, verifyPayment } = require("../controllers/paymentController.js");

const router = express.Router();

router.post("/booking", protect, createdBooking);
router.post("/verify", protect, verifyPayment);

module.exports = router;
