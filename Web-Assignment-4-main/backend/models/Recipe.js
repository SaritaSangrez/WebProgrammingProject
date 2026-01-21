const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: { type:String, required: true },
  description: { type:String },
  ingredients: [{ type:String }],
  steps: [{ type:String }],
  image: { type:String, default: "gallery.jpg" },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tags: [{ type: String }],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

recipeSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
