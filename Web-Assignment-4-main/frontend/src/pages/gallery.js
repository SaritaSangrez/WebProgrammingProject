import React from "react";

import Header from "../components/homeComp/header";
import Footer from "../components/homeComp/footer";
import GalleryHero from "../components/gallerycomp/galleryhero";
import GalleryGrid from "../components/gallerycomp/gallerygrid";

function Gallery() {
  return (
    <div>
      <Header />
      <GalleryHero />
      <main>
        <GalleryGrid />
      </main>
      <Footer />
    </div>
  );
}

export default Gallery;
