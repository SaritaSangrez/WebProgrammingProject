// src/components/Contact/ContactSection.js
import React from "react";
import ContactForm from "./contactform";
import ContactInfo from "./contactinfo";
import "./contact.css";

export default function ContactSection() {
  return (
    <section className="contactSection container">
      <div className="contactFlex">
        <ContactForm />
        <ContactInfo />
      </div>
    </section>
  );
}
