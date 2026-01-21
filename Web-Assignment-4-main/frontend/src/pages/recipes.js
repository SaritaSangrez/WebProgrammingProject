import React, { useState, useEffect } from "react";
import { imageMap } from "../imageloader/image";
import Header from "../components/homeComp/header";
import Footer from "../components/homeComp/footer";
import RecipesHero from "../components/recipescomp/recipehero";
import RecipesSection from "../components/recipescomp/recipesection";

export default function Recipes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [allRecipes, setAllRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);

// Map backend titles to your existing imageMap keys
const titleToImageKey = {
  "Chicken Biryani": "Karachibiryani.jpg",
  "Gajar Halwa" : "gajar.jpg",
  "Nihari": "nihari.jfif",
  "Sajji": "sajji.jfif",
  "Haleem": "Haleem.jfif",
  "Chapli Kebab": "chaplikebab.jpg",
  "Tiramisu": "Tiramisu.jfif",
  "Buritto": "Buritto.jfif",
  "Fries": "fries.jfif"
};

useEffect(() => {
  fetch("http://localhost:5000/api/recipes")
    .then((res) => res.json())
    .then((data) => {
      const mapped = data.data.map(r => ({
        ...r,
        // Use your existing imageMap via the key mapping
        image: imageMap[titleToImageKey[r.title]] || "https://via.placeholder.com/300x200"
      }));
      setAllRecipes(mapped);
      setFilteredRecipes(mapped);
    })
    .catch((err) => console.error("Error fetching recipes:", err));
}, []);

  // Search filter
  useEffect(() => {
    const results = allRecipes.filter((recipe) =>
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredRecipes(results);
  }, [searchTerm, allRecipes]);

  return (
    <>
      <Header />
      <RecipesHero />

      <div style={{ padding: "20px", textAlign: "center" }}>
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "10px",
            width: "60%",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <RecipesSection recipes={filteredRecipes} />

      <Footer />
    </>
  );
}
