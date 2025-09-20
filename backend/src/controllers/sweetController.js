const Sweet = require("../models/sweet");
const mongoose = require("mongoose");
// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected ✅");
  } catch (err) {
    console.error("DB connection failed ❌", err.message);
    process.exit(1);
  }
};

// Add a new sweet
const addSweet = async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;
    const image =
      req.file?.path || "https://via.placeholder.com/300x200?text=No+Image";

    const sweet = await Sweet.create({
      name,
      category,
      price,
      quantity,
      image,
    });
    res.status(201).json(sweet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all sweets
const getSweets = async (req, res) => {
  try {
    const sweets = await Sweet.find();
    res.json(sweets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search sweets
const getSweetsSearch = async (req, res) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const filter = {};

    if (name) filter.name = { $regex: name, $options: "i" };
    if (category) filter.category = category;
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);

    const sweets = await Sweet.find(filter);
    res.json(sweets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a sweet
const updateSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });

    const { name, category, price, quantity } = req.body;
    if (req.file?.path) sweet.image = req.file.path;

    if (name) sweet.name = name;
    if (category) sweet.category = category;
    if (price) sweet.price = price;
    if (quantity) sweet.quantity = quantity;

    await sweet.save();
    res.json(sweet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a sweet
const deleteSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });

    await sweet.deleteOne();
    res.json({ message: "Sweet deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Purchase sweet
const purchaseSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });

    if (sweet.quantity < 1)
      return res.status(400).json({ message: "Out of stock" });

    sweet.quantity -= 1;
    await sweet.save();
    res.json(sweet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Restock sweet (Admin only)
const restockSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) return res.status(404).json({ message: "Sweet not found" });

    const { quantity } = req.body;
    if (!quantity || quantity <= 0)
      return res.status(400).json({ message: "Invalid quantity" });

    sweet.quantity += Number(quantity);
    await sweet.save();
    res.json(sweet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addSweet,
  getSweets,
  getSweetsSearch,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
};
