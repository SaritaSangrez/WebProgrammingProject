const Gallery = require("../models/Gallery");

// GET all images (public)
exports.getGallery = async (req, res) => {
  const images = await Gallery.find();
  res.json({ data: images });
};

// ADD image
exports.createImage = async (req, res) => {
  const data = {};
  if (req.body.title) data.title = req.body.title;
  data.owner = req.user._id;

  if (req.file) data.image = req.file.filename; // <-- multer file

  if (!data.image) return res.status(400).json({ message: "Image required" });

  const img = await Gallery.create(data);
  res.status(201).json({ data: img });
};

// DELETE image
exports.deleteImage = async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  res.json({ message: "Image deleted" });
};
