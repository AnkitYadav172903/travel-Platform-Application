const express = require("express");
const protect = require("../middleware/authMiddleware.js");
const admin = require("../middleware/adminMiddleare.js");
const { getAdminStats } = require("../controllers/adminController.js");

const router = express.Router();

router.get("/", protect, admin, getAdminStats);

module.exports = router;
