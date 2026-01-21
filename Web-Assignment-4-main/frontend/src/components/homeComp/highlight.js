import React from "react";
import styles from "./highlight.module.css";
import recipesImg from "../../images/recipies.jpg";
import travelImg from "../../images/travel.jpg";
import galleryImg from "../../images/gallery.jpg";
import aboutImg from "../../images/about.jpg";

const Highlights = () => {
  return (
    <section className={`${styles.highlights} ${styles.container}`}>
      <h2>Highlights</h2>
      <div className={`${styles.flexRow} ${styles.highlightsGrid}`}>
        <div className={styles.card}>
          <img src={recipesImg} alt="Top Recipes" />
          <h3>Top Recipes</h3>
          <p>Explore our favorite Pakistani dishes with step-by-step guides.</p>
          <a href="/recipes" className={styles.btn}>View Recipes</a>
        </div>
        <div className={styles.card}>
          <img src={travelImg} alt="Our Travel Blog" />
          <h3>Our Travel Blog</h3>
          <p>Read stories from our food adventures across Pakistan.</p>
          <a href="/blog" className={styles.btn}>Read Blog</a>
        </div>
        <div className={styles.card}>
          <img src={galleryImg} alt="Photo Gallery" />
          <h3>Photo Gallery</h3>
          <p>See stunning photos of foods and places we've visited.</p>
          <a href="/gallery" className={styles.btn}>View Gallery</a>
        </div>
        <div className={styles.card}>
          <img src={aboutImg} alt="About Us" />
          <h3>About Us</h3>
          <p>Learn more about our trio and passion for food.</p>
          <a href="/about" className={styles.btn}>Learn More</a>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
