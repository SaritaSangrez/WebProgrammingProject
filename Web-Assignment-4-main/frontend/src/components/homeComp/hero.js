import React from "react";
import styles from "./hero.module.css";
import heroImg from "../../images/hero.jpg";

const Hero = () => {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${heroImg})` }}>
      <div className={styles.heroContent}>
        <h2>Discover Pakistan's Culinary Treasures</h2>
        <p>Join us on our flavorful journey!</p>
      </div>
    </section>
  );
};

export default Hero;
