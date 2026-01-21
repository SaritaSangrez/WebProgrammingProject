// backend/validators/recipeValidator.js
const Joi = require("joi");

exports.createRecipeSchema = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().allow(""),
  ingredients: Joi.array().items(Joi.string()).required(),
  steps: Joi.array().items(Joi.string()).required(),
  tags: Joi.array().items(Joi.string())
});

exports.updateRecipeSchema = Joi.object({
  title: Joi.string().min(3),
  description: Joi.string().allow(""),
  ingredients: Joi.array().items(Joi.string()),
  steps: Joi.array().items(Joi.string()),
  tags: Joi.array().items(Joi.string())
});
