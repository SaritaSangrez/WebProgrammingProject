import React from "react";

import Header from "../components/homeComp/header";
import Footer from "../components/homeComp/footer";
import BlogHero from "../components/blogcomp/bloghero";
import BlogPosts from "../components/blogcomp/blogposts";
import Sidebar from "../components/blogcomp/blogsidebar";
import styles from "./blogpage.module.css"; // <-- import modular CSS

function Blog() {
  return (
    <div>
      <Header />
      <BlogHero />
      <main className={styles.blogContainer}>
        <div className={styles.blogPosts}>
          <BlogPosts />
        </div>
        <div className={styles.sidebarWrapper}>
          <Sidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Blog;
