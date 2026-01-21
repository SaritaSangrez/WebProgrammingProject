const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth");
const galleryController = require("../controllers/galleryController");
const upload = require("../middlewares/upload"); // <-- multer

// PUBLIC
router.get("/", galleryController.getGallery);

// ADMIN
router.post("/", protect, upload.single("image"), galleryController.createImage); // <-- support upload
router.delete("/:id", protect, galleryController.deleteImage);

module.exports = router;
