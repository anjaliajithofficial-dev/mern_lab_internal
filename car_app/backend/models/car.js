const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  brand: String,
  model: String,
  color: String,
  price: Number
});

module.exports = mongoose.model("Car", carSchema);