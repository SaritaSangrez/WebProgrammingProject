// src/pages/Contact.js
import React from "react";

import Header from "../components/homeComp/header";
import Footer from "../components/homeComp/footer";
import ContactHero from "../components/contactcomp/contacthero";
import ContactSection from "../components/contactcomp/contactsection";


export default function Contact() {
  return (
    <>
      <Header />
      <ContactHero />
      <ContactSection />
      <Footer />
    </>
  );
}
