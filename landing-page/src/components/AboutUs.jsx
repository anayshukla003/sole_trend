import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const AboutUs = () => {
  // Page container style
  const pageStyle = {
    minHeight: "100vh",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #f0f8ff, #d6eaff)",
  };

  // Card style
  const cardStyle = {
    maxWidth: "800px",
    margin: "0 auto",
    background: "white",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)",
    textAlign: "center",
  };

  // Heading style
  const headingStyle = {
    fontWeight: "bold",
    color: "#007BFF",
  };

  // Paragraph style
  const textStyle = {
    fontSize: "1.1rem",
    lineHeight: "1.6",
    color: "#333",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>About Us</h2>
        <p style={textStyle}>
          Welcome to <strong>Sneaker</strong> — your ultimate destination for
          premium footwear. Our mission is to deliver high-quality, stylish, and
          comfortable sneakers for every occasion.
        </p>
        <p style={textStyle}>
          We started with a passion for sneakers and a vision to make them
          accessible to everyone. From classic designs to the latest trends, we
          offer a wide range of footwear that blends fashion, performance, and
          durability.
        </p>
        <p style={textStyle}>
          Thank you for being part of our journey. Step into style with us today!
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
