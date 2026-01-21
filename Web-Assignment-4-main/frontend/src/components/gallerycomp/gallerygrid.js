import React from "react";
import styles from "./gallerygrid.module.css"; // must match your CSS file name
const galleryImages = [
  { id: 1, img: require("../../images/Karachibiryani.jpg"), alt: "Delicious Biryani" },
  { id: 2, img: require("../../images/streetfood.jpg"), alt: "Street Food Lahore" },
  { id: 3, img: require("../../images/chaplikebab.jpg"), alt: "Chapli Kebabs" },
  { id: 4, img: require("../../images/restaurant.jpg"), alt: "Restaurant Ambience" },
  { id: 5, img: require("../../images/deserts.jpg"), alt: "Sweet Desserts" },
  { id: 6, img: require("../../images/tea.jpg"), alt: "Tea Spot" },
];
function GalleryGrid() {
  return (
    <div className={styles.galleryContainer}>
      {/* Video section */}
      <div className={styles.videoContainer}>
        <video controls className={styles.video}>
          <source src="/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Image grid */}
      <div className={styles.galleryGrid}>
        {galleryImages.map((item) => (
          <div key={item.id} className={styles.galleryItem}>
            <img src={item.img} alt={item.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}


export default GalleryGrid;