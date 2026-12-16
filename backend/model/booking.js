const mongoose = require("mongoose");
const hotelSchema = new mongoose.Schema(
  { user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
bookings: [
    { 
       hotel: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true },
         checkInDate: { type: Date, required: true },
         checkOutDate: { type: Date, required: true },
         numberOfGuests: { type: Number, required: true },
         totalPrice: { type: Number, required: true },
     }],
    paymentId : { type: String},
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", hotelSchema);