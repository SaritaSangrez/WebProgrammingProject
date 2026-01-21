const User = require("../models/User");
const Recipe = require("../models/Recipe");
const Gallery = require("../models/Gallery"); // create Gallery model if not already

exports.getDashboardStats = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalRecipes = await Recipe.countDocuments();
  const totalGalleryItems = await Gallery.countDocuments();

  res.json({ totalUsers, totalRecipes, totalGalleryItems });
};
