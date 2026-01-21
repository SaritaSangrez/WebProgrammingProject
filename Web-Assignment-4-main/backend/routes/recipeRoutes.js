const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const { protect } = require('../middlewares/auth');
const validate = require("../middlewares/validate");
const { createRecipeSchema, updateRecipeSchema } = require("../validators/recipeValidator");
const upload = require('../middlewares/upload');

router.get('/', recipeController.getRecipes);
router.get('/:id', recipeController.getRecipe);
router.post('/', protect, upload.single("image"), validate(createRecipeSchema), recipeController.createRecipe);
router.patch('/:id', protect, upload.single('image'), validate(updateRecipeSchema), recipeController.updateRecipe);
router.delete('/:id', protect, recipeController.deleteRecipe);
module.exports = router;
