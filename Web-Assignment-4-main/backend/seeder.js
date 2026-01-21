const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");
const Recipe = require("./models/Recipe");
const User = require("./models/User");

connectDB();

const importData = async () => {
  try {
    // Optional: clear collections if you want a fresh start
    // await Recipe.deleteMany();
    // await User.deleteMany();

    // Check if admin exists
    const existingAdmin = await User.findOne({ email: "shanzay@foodie.com" });
    if (!existingAdmin) {
      await User.create({
        name: "Admin User",
        email: "shanzay@foodie.com",
        password: "123456",
        role: "admin",
      });
      console.log("Admin user created ✔");
    } else {
      console.log("Admin user already exists ✔");
    }

    // Create a dummy regular user for recipe ownership
    const user = await User.findOne({ role: "user" }) || 
                 await User.create({
                   name: "Demo User",
                   email: "demo@foodie.com",
                   password: "123456",
                   role: "user",
                 });

    // Only insert recipes if they don't exist
    const recipesCount = await Recipe.countDocuments();
    if (recipesCount === 0) {
      const recipes = [
        {
          title: "Tiramisu",
          description: "Delicious Italian coffee-flavored dessert",
          ingredients: ["Mascarpone cheese", "Eggs", "Sugar", "Coffee", "Ladyfingers", "Cocoa powder"],
          steps: ["Prepare coffee", "Mix mascarpone and eggs", "Layer ladyfingers and mixture", "Chill and serve"],
          owner: user._id
        },
        {
          title: "Burittos",
          description: "A flour tortilla wrapped with rice, beans, meat, and veggies.",
          ingredients: ["Flour tortilla", "Rice", "Beans", "Meat", "Veggies"],
          steps: ["Prepare ingredients", "Cook meat", "Assemble burrito", "Serve"],
          owner: user._id
        },
        {
          title: "Fries",
          description: "Crispy golden French fries",
          ingredients: ["Potatoes", "Salt", "Oil"],
          steps: ["Peel potatoes", "Cut into strips", "Fry in hot oil", "Season with salt", "Serve hot"],
          owner: user._id
        },
      ];

      await Recipe.insertMany(recipes);
      console.log("Recipes Imported ✔");
    } else {
      console.log("Recipes already exist ✔");
    }

    process.exit();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

importData();
