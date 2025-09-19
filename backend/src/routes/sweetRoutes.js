const express = require("express");
const router = express.Router();
const parser = require("../middleware/upload");
const { protect, admin } = require("../middleware/authMiddleware");
const {
  addSweet,
  getSweets,
  getSweetsSearch,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
} = require("../controllers/sweetController");

// Routes
router.post("/", protect, admin, parser.single("image"), addSweet);
router.get("/", getSweets);
router.get("/search", getSweetsSearch);
router.put("/:id", protect, admin, parser.single("image"), updateSweet);
router.delete("/:id", protect, admin, deleteSweet);
router.post("/:id/purchase", protect, purchaseSweet);
router.post("/:id/restock", protect, admin, restockSweet);

module.exports = router;
