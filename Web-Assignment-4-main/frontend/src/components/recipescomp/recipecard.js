import React, { useState, useEffect } from 'react';
import styles from "./recipecard.module.css";

export default function RecipeCard({ _id, image, title, description, ingredients = [], steps }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorite(favorites.includes(_id));
  }, [_id]);

  const toggleFavorite = () => {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      favorites = favorites.filter(fav => fav !== _id);
    } else {
      favorites.push(_id);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className={styles.card}>
      <img 
        src={image} 
        alt={title} 
        className={styles.cardImage}
        style={{ width: "100%", height: "200px", objectFit: "cover" }} 
      />

      <h3>{title}</h3>
      <p>{description}</p>

      <button
        onClick={toggleFavorite}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "24px",
          color: isFavorite ? "red" : "grey",
        }}
      >
        {isFavorite ? "❤︎" : "♡"}
      </button>

      <details>
        <summary className={styles.detailsSummary}>Read More</summary>
        <div className={styles.detailsContent}>
          <h4>Ingredients</h4>
          <ul>
            {ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
          </ul>

          <h4>Steps</h4>
          <p>{steps}</p>
        </div>
      </details>
    </div>
  );
}
