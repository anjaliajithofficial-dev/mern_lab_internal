const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const carRoutes = require("./routes/carRoutes");

const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Root route (IMPORTANT)
app.get("/", (req, res) => {
  res.send("🚗 API is running");
});

// API routes
app.use("/cars", carRoutes);

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});