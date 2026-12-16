const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
dotenv.config();
connectDB();


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("TravelBooking platform is working properly!");
});

app.use('/api/auth', require('./routes/authRoutes.js'));
app.use('/api/hotels', require('./routes/hotelRoutes.js'));
app.use('/api/bookings', require('./routes/bookingRoutes.js'));
app.use('/api/payments', require('./routes/paymentRoutes.js'));
app.use('/api/admin', require('./routes/adminRoutes.js'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

