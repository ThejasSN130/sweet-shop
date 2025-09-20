const Sweet = require("../models/sweet");

// Sample data for testing
let sampleSweets = [
  {
    _id: "1",
    name: "Chocolate Cake",
    category: "Cake",
    price: 15.99,
    quantity: 10,
    image: "https://via.placeholder.com/300x200?text=Chocolate+Cake",
  },
  {
    _id: "2",
    name: "Vanilla Cupcake",
    category: "Cupcake",
    price: 3.99,
    quantity: 25,
    image: "https://via.placeholder.com/300x200?text=Vanilla+Cupcake",
  },
  {
    _id: "3",
    name: "Strawberry Cheesecake",
    category: "Cheesecake",
    price: 12.99,
    quantity: 8,
    image: "https://via.placeholder.com/300x200?text=Strawberry+Cheesecake",
  },
];

// Add a new sweet
const addSweet = async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;
    const image =
      req.file?.path || "https://via.placeholder.com/300x200?text=No+Image";

    const newSweet = {
      _id: Date.now().toString(),
      name,
      category,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      image,
    };

    sampleSweets.push(newSweet);
    res.status(201).json(newSweet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all sweets
const getSweets = async (req, res) => {
  try {
    res.json(sampleSweets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search sweets
const getSweetsSearch = async (req, res) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    let filteredSweets = [...sampleSweets];

    if (name) {
      filteredSweets = filteredSweets.filter((sweet) =>
        sweet.name.toLowerCase().includes(name.toLowerCase())
      );
    }
    if (category) {
      filteredSweets = filteredSweets.filter(
        (sweet) => sweet.category.toLowerCase() === category.toLowerCase()
      );
    }
    if (minPrice) {
      filteredSweets = filteredSweets.filter(
        (sweet) => sweet.price >= Number(minPrice)
      );
    }
    if (maxPrice) {
      filteredSweets = filteredSweets.filter(
        (sweet) => sweet.price <= Number(maxPrice)
      );
    }

    res.json(filteredSweets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a sweet
const updateSweet = async (req, res) => {
  try {
    const sweetIndex = sampleSweets.findIndex(
      (sweet) => sweet._id === req.params.id
    );
    if (sweetIndex === -1)
      return res.status(404).json({ message: "Sweet not found" });

    const { name, category, price, quantity } = req.body;
    const image = req.file?.path || sampleSweets[sweetIndex].image;

    sampleSweets[sweetIndex] = {
      ...sampleSweets[sweetIndex],
      name: name || sampleSweets[sweetIndex].name,
      category: category || sampleSweets[sweetIndex].category,
      price: price ? parseFloat(price) : sampleSweets[sweetIndex].price,
      quantity: quantity
        ? parseInt(quantity)
        : sampleSweets[sweetIndex].quantity,
      image,
    };

    res.json(sampleSweets[sweetIndex]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a sweet
const deleteSweet = async (req, res) => {
  try {
    const sweetIndex = sampleSweets.findIndex(
      (sweet) => sweet._id === req.params.id
    );
    if (sweetIndex === -1)
      return res.status(404).json({ message: "Sweet not found" });

    sampleSweets.splice(sweetIndex, 1);
    res.json({ message: "Sweet deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Purchase sweet
const purchaseSweet = async (req, res) => {
  try {
    const sweetIndex = sampleSweets.findIndex(
      (sweet) => sweet._id === req.params.id
    );
    if (sweetIndex === -1)
      return res.status(404).json({ message: "Sweet not found" });

    if (sampleSweets[sweetIndex].quantity < 1)
      return res.status(400).json({ message: "Out of stock" });

    sampleSweets[sweetIndex].quantity -= 1;
    res.json(sampleSweets[sweetIndex]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Restock sweet (Admin only)
const restockSweet = async (req, res) => {
  try {
    const sweetIndex = sampleSweets.findIndex(
      (sweet) => sweet._id === req.params.id
    );
    if (sweetIndex === -1)
      return res.status(404).json({ message: "Sweet not found" });

    const { quantity } = req.body;
    if (!quantity || quantity <= 0)
      return res.status(400).json({ message: "Invalid quantity" });

    sampleSweets[sweetIndex].quantity += Number(quantity);
    res.json(sampleSweets[sweetIndex]);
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
