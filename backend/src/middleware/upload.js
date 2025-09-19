const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// Configure Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "Sweet_App",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

// Create multer instance with Cloudinary storage
const parser = multer({ storage });

module.exports = parser; // ✅ export correctly
