// src/components/Navbar.js
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../assets/logo.jpg'; // Adjust the path as necessary
import { CartContext } from './CartContext';

const SneakerNavbar = () => {
    const { cartItems } = useContext(CartContext);
    const cartCount = cartItems.length;
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Brand */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img src={logo} alt="logo" width="30" height="30" className="me-2" />
          <strong>Sneaker</strong>
        </Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item dropdown mx-2">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="shopDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Shop
              </a>
              <ul className="dropdown-menu" aria-labelledby="shopDropdown">
                <li>
                  <Link className="dropdown-item" to="/men-footwear">
                    Men
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/women-footwear">
                    Women
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item mx-2">
  <Link className="nav-link" to="/about">About</Link>
</li>

            <li className="nav-item mx-2">
  <Link className="nav-link" to="/blog">Blog</Link>
</li>

            <li className="nav-item mx-2">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
          </ul>

          {/* Right side icons */}
          <div className="d-flex align-items-center">
              <Link to="/cart" className="text-dark me-5 position-relative">
                  <FaShoppingCart role="button" />
                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cartCount}
                    </span>
                  )}
              </Link>
              <Link to="/login" className="text-dark">
                  <FaUser role="button" />
              </Link>
          </div>




          
        </div>
      </div>
    </nav>
  );  
};

export default SneakerNavbar;
