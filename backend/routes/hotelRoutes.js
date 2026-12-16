const express = require("express");
const Protect = require("../middleware/authMiddleware.js");
const admin = require("../middleware/adminMiddleare.js");
const { getHotels, createHotel, getHotelById, updateHotel, deleteHotel } = require("../controllers/hotelController.js");
const multer = require("multer");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.route("/").get(getHotels).post(Protect, admin, upload.single("image"), createHotel);
router.route("/:id").get(getHotelById).put(Protect, admin, upload.single("image"), updateHotel).delete(Protect, admin, deleteHotel);

module.exports = router;