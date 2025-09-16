import React, { useState } from 'react';
import girlImage from '../assets/boys.avif';
import skateboardImage from '../assets/skateshoes.jpg';

const WhyChooseUs = () => {
  const [hover, setHover] = useState(false);

  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: '60px 20px',
    gap: '40px',
  };

  const columnStyle = {
    flex: '1 1 300px',
    maxWidth: '500px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  };

  const heading = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: '20px',
    textAlign: 'center',
  };

  const paragraph = {
    fontSize: '1rem',
    color: '#4b5563',
    lineHeight: '1.6',
    marginBottom: '20px',
    textAlign: 'center',
  };

  const shopBtn = {
    border: '2px solid #f97316',
    color: hover ? '#fff' : '#f97316',
    padding: '10px 24px',
    fontWeight: '500',
    borderRadius: '9999px',
    backgroundColor: hover ? '#f97316' : 'transparent',
    cursor: 'pointer',
    marginBottom: '30px',
    transition: 'all 0.3s ease',
  };

  const imageStyle = {
    width: '100%',
    borderRadius: '16px',
    objectFit: 'cover',
    maxHeight: '400px',
  };

  const imageStyle1 = {
    width: '100%',
    borderRadius: '16px',
    objectFit: 'contain',
    maxHeight: '400px',
  };

  return (
    <div style={containerStyle}>
      {/* Left Section */}
      <div style={columnStyle}>
        <img src={girlImage} alt="Model" style={imageStyle1} />
      </div>

      {/* Right Section */}
      <div style={columnStyle}>
        <h2 style={heading}>Why Choose Us?</h2>
        <p style={paragraph}>
          The LuxeState Difference. Our products are crafted to order in small batches
          and shipped directly to you. There's never unsold inventory, no middlemen or high
          markups to cover costs.
        </p>
        <button
          style={shopBtn}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Shop Now
        </button>
        <img src={skateboardImage} alt="Skateboard" style={imageStyle} />
      </div>
    </div>
  );
};

export default WhyChooseUs;
