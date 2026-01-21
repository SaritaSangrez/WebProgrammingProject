import React from "react";
import styles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} ${styles.flexRow}`}>
        <div className={styles.footerContact}>
          <p>Contact: foodietravelers@gmail.com | +92-123-456789</p>
        </div>
        <div className={`${styles.footerSocial} ${styles.flexRow}`}>
          <a href="#" className={styles.socialIcon}>Facebook</a>
          <a href="#" className={styles.socialIcon}>Instagram</a>
          <a href="#" className={styles.socialIcon}>Twitter</a>
        </div>
      </div>
      <p>&copy; 2023 Foodie Travelers. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
