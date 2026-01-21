import React from "react";
import styles from "./hero.module.css";

const Hero = () => {
  return (
    <section className={`${styles.hero} ${styles.aboutHero}`}>
      <div className={styles.heroContent}>
        <h2>About Us</h2>
        <p>Meet the team behind Foodie Travelers</p>
      </div>
    </section>
  );
};

export default Hero;
