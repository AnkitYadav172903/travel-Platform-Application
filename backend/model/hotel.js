const mongoose = require("mongoose");
const hotelSchema = new mongoose.Schema(
  { name: {type: String, required: true},
    location: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    amenities: {type: [String], required: true},
    imageUrl: {type: String, required: true},
    rating: {type: Number, default: 0},
    reviews: [{ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, comment: String, rating: Number }],
  },
  { timestamps: true });

module.exports = mongoose.model("Hotel", hotelSchema);
