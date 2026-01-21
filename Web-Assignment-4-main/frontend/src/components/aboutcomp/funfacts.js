import React from "react";
import styles from "./funfact.module.css";

const FunFacts = () => {
  return (
    <section className={styles.funFacts}>
      <h2>Fun Facts!</h2>
      <div className={styles.funGrid}>
        <div className={styles.funCard}>
          <h3>Favorite Foods 😋🍽️</h3>
          <ul>
            <li>Biryani</li>
            <li>Chapli Kebab</li>
            <li>Karahi</li>
          </ul>
        </div>
        <div className={styles.funCard}>
          <h3>Favorite Cities 🍃˚.⛰️⋆</h3>
          <ul>
            <li>Lahore</li>
            <li>Karachi</li>
            <li>Hunza</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FunFacts;
