const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUsers } = require("../controllers/authController.js");
const Protect = require("../middleware/authMiddleware.js");
const admin = require("../middleware/adminMiddleare.js");



router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", Protect, admin, getUsers);

module.exports = router;