const Recipe = require('../models/Recipe');
const catchAsync = require('../middlewares/catchAsync');

// Create
exports.createRecipe = catchAsync(async (req, res) => {
  const data = req.body;
  data.owner = req.user._id;

  // handle uploaded image
  if (req.file) {
    data.image = req.file.filename; // store filename in DB
  }

  const recipe = await Recipe.create(data);
  res.status(201).json({ data: recipe });
});

// Read list with pagination/search/sort
exports.getRecipes = catchAsync(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.max(1, parseInt(req.query.limit) || 10);
  const skip = (page - 1) * limit;

  let query = {};
  if (req.query.search) query.$text = { $search: req.query.search };
  if (req.query.tag) query.tags = req.query.tag;

  let mongooseQuery = Recipe.find(query).skip(skip).limit(limit);
  if (req.query.sort) mongooseQuery = mongooseQuery.sort(req.query.sort);

  const [docs, total] = await Promise.all([
    mongooseQuery.exec(),
    Recipe.countDocuments(query),
  ]);

  const formatted = docs.map(r => ({
    ...r._doc,
    image: r.image
      ? `${process.env.BASE_URL}/uploads/${r.image}`
      : null
  }));

  res.json({ total, page, limit, data: formatted });
});

// Get single
exports.getRecipe = catchAsync(async (req, res) => {
  const r = await Recipe.findById(req.params.id).populate('owner', 'name email');
  if (!r) return res.status(404).json({ message: 'Not found' });
  res.json({ data: r });
});

// Update
exports.updateRecipe = catchAsync(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Not found' });
  if (recipe.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }
  Object.assign(recipe, req.body);
  if (req.file) recipe.image = req.file.filename;
  await recipe.save();
  res.json({ data: recipe });
});

// Delete
exports.deleteRecipe = catchAsync(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Not found' });
  if (recipe.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }
  await recipe.remove();
  res.json({ message: 'Deleted' });
});

exports.getAllRecipes = async (req, res) => {
  const recipes = await Recipe.find();

  const formatted = recipes.map(r => ({
    _id: r._id,
    title: r.title,
    description: r.description,
    ingredients: r.ingredients,
    steps: r.steps,
    image: r.image ? `${process.env.BASE_URL}/uploads/${r.image}` : null
  }));

  res.json({ data: formatted });
};

