import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Registration = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
  };

  // Background animation style
  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, skyblue, #007BFF)",
    backgroundSize: "400% 400%",
    animation: "gradientAnimation 8s ease infinite",
  };

  // Card style
  const cardStyle = {
    width: "100%",
    maxWidth: "500px",
    background: "white",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0px 4px 20px rgba(187, 229, 235, 0.93)",
    transform: isHovered ? "scale(1.02)" : "scale(1)",
    transition: "transform 0.3s ease",
  };

  // Button style
  const buttonStyle = {
  backgroundColor: isHovered ? "aqua" : "skyblue",
  border: "none",
  width: "60%",
  padding: "10px",
  color: "black",
  transition: "background-color 0.3s ease",
  display: "block",       // Makes it a block element
  margin: "0 auto",       // Centers horizontally
  textAlign: "center",    // Ensures text inside is centered
};

  return (
    <div style={pageStyle}>
      {/* Gradient animation keyframes */}
      <style>
        {`
          @keyframes gradientAnimation {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <form
        onSubmit={handleRegister}
        style={cardStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <h2 className="text-center mb-4 fw-bold">Sign Up</h2>

        {/* Name */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Email address</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Submit button */}
        <button type="submit" style={buttonStyle}>
          Register
        </button>

        {/* Back to login */}
        <div className="mt-3 text-center">
          <small>
            Already have an account?{" "}
            <Link to="/login" className="text-decoration-none">
              Login
            </Link>
          </small>
        </div>
      </form>
    </div>
  );
};

export default Registration;
