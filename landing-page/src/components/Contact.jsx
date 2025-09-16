// src/components/Contact.jsx
import React from "react";

const Contact = () => {
  const containerStyle = {
    minHeight: "100vh",
    background: "linear-gradient(to right, #87ceeb, #1e90ff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  };

  const cardStyle = {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    width: "100%",
    maxWidth: "1000px",
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
  };

  const formStyle = {
    flex: 1,
    minWidth: "300px",
  };

  const infoStyle = {
    flex: 1,
    minWidth: "300px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    border: "1px solid #ccc",
    borderRadius: "6px",
    outline: "none",
    transition: "border-color 0.3s",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#1e90ff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.3s",
  };

  const headingStyle = { color: "#1e90ff", marginBottom: "15px" };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* Contact Form */}
        <div style={formStyle}>
          <h2 style={headingStyle}>Contact Us</h2>
          <input type="text" placeholder="Your Name" style={inputStyle} />
          <input type="email" placeholder="Your Email" style={inputStyle} />
          <textarea placeholder="Your Message" rows="4" style={inputStyle}></textarea>
          <button
            style={buttonStyle}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#005cbf")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#1e90ff")}
          >
            Send Message
          </button>
        </div>

        {/* Contact Details */}
        <div style={infoStyle}>
          <h2 style={headingStyle}>Get in Touch</h2>
          <p><strong>📍 Address:</strong> 123 Sneaker Street, Mumbai, India</p>
          <p><strong>📞 Phone:</strong> +91 98765 43210</p>
          <p><strong>✉ Email:</strong> support@sneakerstore.com</p>
          <p><strong>🕒 Working Hours:</strong> Mon - Sat: 9:00 AM - 8:00 PM</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
