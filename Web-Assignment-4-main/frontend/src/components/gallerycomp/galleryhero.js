import React from "react";
import styles from "./galleryhero.module.css";

function GalleryHero() {
  return (
    <section className={styles.galleryHero}>
      <div className={styles.heroContent}>
        <h2>Our Food & Travel Gallery</h2>
        <p>Memories from our foodie adventures across Pakistan</p>
      </div>
    </section>
  );
}

export default GalleryHero;
