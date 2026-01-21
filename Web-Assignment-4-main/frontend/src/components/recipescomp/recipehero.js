import React from "react";
import styles from "./recipehero.module.css";

export default function RecipesHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h2>Our Favorite Recipes</h2>
        <p>Explore the flavors of Pakistan with these traditional dishes</p>
      </div>
    </section>
  );
}
