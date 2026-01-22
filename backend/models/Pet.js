const mongoose = require("mongoose");

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, required: true }, 
    breed: { type: String },
    age: { type: Number },
    gender: { type: String, enum: ["Male", "Female"] },
    description: { type: String },
    status: { type: String, enum: ["Available", "Adopted"], default: "Available" },
    image: { type: String }, 
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pet", petSchema);
