const mongoose = require("mongoose");
const Sweet = require("../models/sweet");
require("dotenv").config();

const MONGO_DB_URI = process.env.MONGO_DB_URI;

async function seedDemoSweets() {
  await mongoose.connect(MONGO_DB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log("Connected to MongoDB");

  await Sweet.deleteMany({});
  console.log("Cleared existing sweets");

  const demoSweets = Array.from({ length: 30 }, (_, i) => ({
    name: `Demo Sweet ${i + 1}`,
    category: "Demo",
    price: 10 + i,
    quantity: 100,
    image: `https://via.placeholder.com/300x200?text=Demo+Sweet+${i + 1}`,
  }));

  await Sweet.insertMany(demoSweets);
  console.log("Inserted 30 demo sweets");
  await mongoose.disconnect();
}

seedDemoSweets().catch((err) => {
  console.error(err);
  process.exit(1);
});
