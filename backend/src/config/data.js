const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const cloudinary = require("../config/cloudinary"); // Cloudinary config
const Sweet = require("../models/sweet"); // Sweet model
require("dotenv").config({ path: "../../.env" });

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

// Sweet data
const sweetsData = [
  {
    name: "Gulab Jamun",
    category: "Indian",
    price: 10,
    quantity: 50,
    file: "gulab_jamun.jpeg",
  },
  {
    name: "Rasgulla",
    category: "Indian",
    price: 12,
    quantity: 40,
    file: "rasgulla.jpeg",
  },
  {
    name: "Barfi",
    category: "Indian",
    price: 8,
    quantity: 60,
    file: "barfi.jpeg",
  },
  {
    name: "Ladoo",
    category: "Indian",
    price: 9,
    quantity: 70,
    file: "ladoo.jpeg",
  },
  {
    name: "Jalebi",
    category: "Indian",
    price: 7,
    quantity: 80,
    file: "jalebi.jpeg",
  },
  {
    name: "Kaju Katli",
    category: "Indian",
    price: 15,
    quantity: 30,
    file: "kaju_katli.jpeg",
  },
  {
    name: "Peda",
    category: "Indian",
    price: 11,
    quantity: 50,
    file: "peda.jpeg",
  },
  {
    name: "Soan Papdi",
    category: "Indian",
    price: 14,
    quantity: 40,
    file: "soan_papdi.jpeg",
  },
  {
    name: "Milk Cake",
    category: "Indian",
    price: 13,
    quantity: 35,
    file: "milk_cake.jpeg",
  },
  {
    name: "Modak",
    category: "Indian",
    price: 10,
    quantity: 45,
    file: "modak.jpg",
  },
  {
    name: "Chocolate Cake",
    category: "Cake",
    price: 20,
    quantity: 25,
    file: "chocolate_cake.jpg",
  },
  {
    name: "Vanilla Cake",
    category: "Cake",
    price: 18,
    quantity: 30,
    file: "vanilla_cake.jpg",
  },
  {
    name: "Black Forest Cake",
    category: "Cake",
    price: 22,
    quantity: 20,
    file: "black_forest.jpeg",
  },
  {
    name: "Strawberry Cake",
    category: "Cake",
    price: 21,
    quantity: 18,
    file: "strawberry_cake.jpeg",
  },
  {
    name: "Cupcake",
    category: "Cake",
    price: 8,
    quantity: 50,
    file: "cupcake.jpeg",
  },
  {
    name: "Chocolate Brownie",
    category: "Cake",
    price: 12,
    quantity: 40,
    file: "brownie.jpeg",
  },
  {
    name: "Carrot Cake",
    category: "Cake",
    price: 19,
    quantity: 22,
    file: "carrot_cake.jpeg",
  },
  {
    name: "Cheesecake",
    category: "Cake",
    price: 25,
    quantity: 15,
    file: "cheesecake.jpeg",
  },
  {
    name: "Fruit Cake",
    category: "Cake",
    price: 23,
    quantity: 12,
    file: "fruit_cake.jpeg",
  },
  {
    name: "Pineapple Cake",
    category: "Cake",
    price: 20,
    quantity: 18,
    file: "pineapple_cake.jpeg",
  },
];

// Upload images to Cloudinary and save to MongoDB
const seedSweets = async () => {
  await connectDB();

  try {
    // Remove existing sweets
    await Sweet.deleteMany({});
    console.log("Existing sweets removed ✅");

    for (const sweet of sweetsData) {
      // Correct path to images folder
      const filePath = path.resolve(__dirname, "images", sweet.file);

      // Check if file exists
      if (!fs.existsSync(filePath)) {
        console.error("File not found ❌:", filePath);
        continue;
      }

      // Upload to Cloudinary
      const result = await cloudinary.uploader.upload(filePath, {
        folder: "Sweet_App",
      });

      // Save sweet in MongoDB
      await Sweet.create({
        name: sweet.name,
        category: sweet.category,
        price: sweet.price,
        quantity: sweet.quantity,
        image: result.secure_url,
      });

      console.log(`Uploaded and saved ✅: ${sweet.name}`);
    }

    console.log("All sweets seeded successfully ✅");
    process.exit();
  } catch (err) {
    console.error("Error seeding sweets ❌", err);
    process.exit(1);
  }
};

seedSweets();
