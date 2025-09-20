const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const sweetRoutes = require("./routes/sweetRoutes");
dotenv.config(); // Load from current directory

// Connect to MongoDB
const connectDB = async () => {
  try {
    if (process.env.MONGO_DB_URI) {
      await mongoose.connect(process.env.MONGO_DB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("MongoDB Database connected Successfully ");
    } else {
      console.log("MongoDB URI not found, using in-memory storage");
    }
  } catch (err) {
    console.error("DB connection failed ", err.message);
    console.log("Continuing without database connection...");
  }
};

connectDB();

const app = express();

// Middleware
// Allow requests from your frontend
app.use(
  cors({
    origin: "http://localhost:5173", // your Vite dev server
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/sweets", sweetRoutes);

const PORT = process.env.PORT || 5000;

module.exports = app;
