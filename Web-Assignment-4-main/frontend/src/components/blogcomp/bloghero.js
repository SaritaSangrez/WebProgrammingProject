import React from "react";
import styles from "./bloghero.module.css";

function BlogHero() {
  return (
    <section className={`${styles.hero} ${styles.blogHero}`}>
      <div className={styles.heroContent}>
        <h2>Food Blog & Travel Stories</h2>
        <p>Discover food adventures across Pakistan</p>
      </div>
    </section>
  );
}

export default BlogHero;
