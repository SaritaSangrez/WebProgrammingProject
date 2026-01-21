import React, { useState } from "react";
import styles from "./blogposts.module.css";
import post1Img from "../../images/lahore-foodstreet.jfif";
import post2Img from "../../images/Karachibiryani.jpg";
import post3Img from "../../images/lahore-foodstreet.jfif";

function BlogPosts() {
  const [expandedPosts, setExpandedPosts] = useState({});

  const togglePost = (id) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const posts = [
    {
      id: "post1",
      img: post1Img,
      title: "Street Food in Lahore",
      summary:
        "Experience the bustling food streets of Lahore with their kebabs, gol gappas, and jalebis...",
      full: "Lahore is known as the heart of Pakistan, and its food streets are a testament to that. From spicy seekh kebabs sizzling on skewers to tangy gol gappas bursting with flavor, the streets are alive with aromas and colors. Sweet jalebis, fried to perfection, provide the perfect end to a food lover’s journey."
    },
    {
      id: "post2",
      img: post2Img,
      title: "Karachi's Famous Biryani",
      summary:
        "A journey through Karachi’s aromatic biryani spots loved by foodies nationwide...",
      full: "Karachi’s biryani is not just food; it’s an emotion. The perfect blend of spices, tender meat, and fragrant rice makes it a national favorite. Each corner of the city has its own biryani joint, with loyal fans debating which one is the best."
    },
    {
      id: "post3",
      img: post3Img,
      title: "Peshawar’s Chapli Kebabs",
      summary:
        "These spicy, crispy kebabs are a Pashtun specialty that attracts food lovers from all over...",
      full: "Chapli kebabs are a Pashtun delicacy, known for their crispy outside and juicy, spicy inside. Best enjoyed with naan and green chutney, they are a symbol of Peshawar’s rich culinary culture."
    }
  ];

  return (
    <div className={styles.blogPosts}>
      {posts.map((post) => (
        <article key={post.id} className={styles.blogCard}>
          <img src={post.img} alt={post.title} />
          <div className={styles.blogCardContent}>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>

            {expandedPosts[post.id] && (
              <p className={styles.blogFull}>{post.full}</p>
            )}

            <button
              className={styles.btn}
              onClick={() => togglePost(post.id)}
            >
              {expandedPosts[post.id] ? "Show Less" : "Read More"}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default BlogPosts;
