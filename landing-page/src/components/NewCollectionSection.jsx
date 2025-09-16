import React from 'react';
import collection1 from '../assets/shoe14.avif';
import collection2 from '../assets/shoe15.jpg';
import collection3 from '../assets/shoe13.jpg';

const WhyChooseUs = () => {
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
    maxWidth: '300px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  };

  const headingStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: '20px',
    textAlign: 'center',
  };

  const shopBtn = {
  border: '2px solid #f97316',
  color: '#f97316',
  padding: '10px 24px',
  fontWeight: '500',
  borderRadius: '9999px',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  marginBottom: '30px',
  transition: 'all 0.3s ease',
};

const handleBtnHover = (e) => {
  e.currentTarget.style.backgroundColor = '#f97316'; // orange
  e.currentTarget.style.color = '#ffffff'; // white text
};

const handleBtnLeave = (e) => {
  e.currentTarget.style.backgroundColor = 'transparent';
  e.currentTarget.style.color = '#f97316';
};


  const sharedImageHoverStyle = {
    width: '100%',
    borderRadius: '16px',
    objectFit: 'contain',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  };

  const smallImageStyle = {
    ...sharedImageHoverStyle,
    maxHeight: '250px',
    marginBottom: '20px',
  };

  const largeImageStyle = {
    ...sharedImageHoverStyle,
    maxHeight: '300px',
  };

  const handleHover = (e) => {
    e.currentTarget.style.transform = 'scale(1.05)';
    e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <div style={containerStyle}>
      {/* Left Section with stacked images */}
      <div style={columnStyle}>
        <img
          src={collection1}
          alt="Model 1"
          style={smallImageStyle}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        />
        <img
          src={collection3}
          alt="Model 2"
          style={smallImageStyle}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        />
      </div>

      {/* Right Section with heading, button, and main image */}
      <div style={columnStyle}>
  <h2 style={headingStyle}>See Our New Collection</h2>
  <button
    style={shopBtn}
    onMouseEnter={handleBtnHover}
    onMouseLeave={handleBtnLeave}
  >
    Shop Now
  </button>
  <img
    src={collection2}
    alt="Main Collection"
    style={largeImageStyle}
    onMouseEnter={handleHover}
    onMouseLeave={handleLeave}
  />
</div>

    </div>
  );
};

export default WhyChooseUs;
