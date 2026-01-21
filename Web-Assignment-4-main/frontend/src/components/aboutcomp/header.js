import React from "react";
import { Link } from "react-router-dom";
import styles from "./header.module.css";
import logo from "../../images/logo.png";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src={logo} alt="Foodie Travelers Logo" />
        <p>Foodie Travelers</p>
      </div>
      <nav className={`${styles.navbar} ${styles.flexRow}`}>
        <ul id="headerNav">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/recipes">Recipes</Link></li>
          <li><Link to="/blog">Food Blog</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
