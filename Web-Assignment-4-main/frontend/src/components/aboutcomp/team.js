import React from "react";
import styles from "./team.module.css";
import shanzay from "../../images/shanzay.jpg";
import laiba from "../../images/laiba.jpg";
import sarita from "../../images/sarita.jpg";

const Team = () => {
  return (
    <section className={styles.team}>
      <h2>Our Team</h2>

      <div className={styles.teamGrid}>
        <div className={styles.teamCard}>
          <img src={shanzay} alt="Shanzay Shah" />
          <h3>Shanzay Shah</h3>
          <p>The storyteller of our journeys. Loves spicy food and traditional recipes.</p>
        </div>

        <div className={styles.teamCard}>
          <img src={laiba} alt="Laiba Nasir" />
          <h3>Laiba Nasir</h3>
          <p>The chef of the group. Enjoys experimenting with regional Pakistani dishes.</p>
        </div>

        <div className={styles.teamCard}>
          <img src={sarita} alt="Sarita Sangrez" />
          <h3>Sarita Sangrez</h3>
          <p>The photographer and blogger. Passionate about capturing food and culture.</p>
        </div>
      </div>
    </section>
  );
};

export default Team;
