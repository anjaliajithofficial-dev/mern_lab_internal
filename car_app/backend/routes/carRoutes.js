const express = require("express");
const Car = require("../models/Car");

const router = express.Router();

// Get all cars
router.get("/", async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (err) {
    console.error("GET /cars Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Count cars
router.get("/count", async (req, res) => {
  try {
    const count = await Car.countDocuments();
    res.json({ count });
  } catch (err) {
    console.error("GET /cars/count Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get single car by ID
router.get("/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Car not found"
      });
    }

    res.json(car);
  } catch (err) {
    console.error("GET /cars/:id Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Add a new car
router.post("/", async (req, res) => {
  try {
    const car = new Car({
      brand: req.body.brand,
      model: req.body.model,
      color: req.body.color,
      price: req.body.price
    });

    await car.save();
    res.status(201).json(car);
  } catch (err) {
    console.error("POST /cars Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete a car
router.delete("/:id", async (req, res) => {
  try {
    const deletedCar = await Car.findByIdAndDelete(req.params.id);

    if (!deletedCar) {
      return res.status(404).json({
        message: "Car not found"
      });
    }

    res.json({
      message: "Car deleted successfully"
    });
  } catch (err) {
    console.error("DELETE /cars/:id Error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;