const mongoose = require("mongoose");

const sweetSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, default: 0 },
    image: { type: String }, // URL from Cloudinary
  },
  { timestamps: true, collection: "Sweets" } // <-- match your DB collection name exactly
);

module.exports = mongoose.model("Sweet", sweetSchema);
