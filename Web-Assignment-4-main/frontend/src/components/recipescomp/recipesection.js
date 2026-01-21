import React from "react";
import RecipeCard from "./recipecard";
import styles from "./recipessection.module.css";

export default function RecipesSection({ recipes }) {
  return (
    <section className={styles.recipesSection}>
      {recipes.length > 0 ? (
        recipes.map((recipe) => (
          <RecipeCard key={recipe._id} {...recipe} />
        ))
      ) : (
        <h2>No recipes found</h2>
      )}
    </section>
  );
}
