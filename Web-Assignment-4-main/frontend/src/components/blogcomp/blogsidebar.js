import React from "react";
import styles from "./blogsidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h3>Latest Posts</h3>
      <ul>
        <li><a href="#">Top 5 Desi Desserts</a></li>
        <li><a href="#">Famous Tea Spots</a></li>
        <li><a href="#">Food Festivals in Pakistan</a></li>
      </ul>

      <h3>Categories</h3>
      <ul>
        <li><a href="#">Street Food</a></li>
        <li><a href="#">Traditional Dishes</a></li>
        <li><a href="#">Travel Stories</a></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
