import React from "react";

export default function ContactInfo() {
  return (
    <div className="contactInfo">
      <h3>Our Info</h3>
      <p><strong>Email:</strong> foodietravelers@gmail.com</p>
      <p><strong>Phone:</strong> +92-123-456789</p>
      <p><strong>Location:</strong> Lahore, Pakistan</p>

      <div className="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.3986278086717!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483ef5b53f3%3A0x31f5df0eb9eb5c2!2sLahore!5e0!3m2!1sen!2s!4v1703000000000"
          width="100%"
          height="200"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
