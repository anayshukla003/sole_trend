

import React from 'react';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Ensure Bootstrap JS is imported for interactivity
import shoe16 from '../assets/shoe16.jpg'; // Adjust the path as necessary
import shoe11 from '../assets/shoe11.png'; // Adjust the path as necessary
const HeroSection = () => {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Left Text Column */}
        <div className="col-md-6 text-start">
          <h1 style={{ fontWeight: 'bold', fontSize: '3rem' }}>
            <span style={{ color: '#000' }}>So</span>
            <span style={{
              display: 'inline-block',
              border: '2px solid orange',
              padding: '0 10px',
              borderRadius: '20px',
              margin: '0 5px',
              color: 'orange'
            }}>
              l
            </span>
            <span style={{ color: '#000' }}>e</span>
            <br />
           Trend <span style={{ color: '#ff5500' }}>!</span>
          </h1>
          <p className="mt-3 text-muted">
            Discover our stylish and comfortable shoes, perfect for every occasion and need.
          </p>
          <button className="btn btn-danger mt-3">Shop Now</button>

          <div className="mt-4 d-flex align-items-center gap-3">
            <img src={shoe11} alt="puma" width="40" height="40" />
            <span className="text-muted">7+ Brand</span>
          </div>
        </div>

        {/* Right Shoe Image */}
        <div className="col-md-6 position-relative">
          <img
            src={shoe16}
            alt="shoe"
            className="img-fluid"
            style={{ zIndex: 1 }}
          />

          {/* Label 1 */}
          <div className="position-absolute top-0 start-50 translate-middle px-2 py-1 rounded shadow" style={{ fontSize: '0.75rem',backgroundColor: 'rgba(145, 237, 244, 0.8)' }}>
            100% Fit Shoelaces
          </div>

          {/* Label 2 */}
          <div className="position-absolute bottom-0 start-0 translate-middle px-2 py-1 rounded shadow" style={{ fontSize: '0.75rem', bottom: '80px', left: '80px',backgroundColor: 'rgba(145, 237, 244, 0.8)' }}>
            Air Flow
          </div>

          {/* Label 3 */}
          <div className="position-absolute bottom-0 end-0  translate-middle  px-2 py-1  rounded shadow" style={{ fontSize: '0.75rem', bottom: '60px', right: '60px',backgroundColor: 'rgba(145, 237, 244, 0.8)' }}>
            100% Comfort
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

