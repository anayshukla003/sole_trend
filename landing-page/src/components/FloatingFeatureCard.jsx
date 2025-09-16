import React from 'react';

const FloatingFeatureCard = ({ image, text }) => {
  return (
    <div
      className="position-relative me-4"
      style={{
        minWidth: '260px',
        borderRadius: '20px',
        background: '#f8f8f8',
        padding: '20px',
        height: '360px',
        boxShadow: '0 8px 16px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Floating Text Box */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '12px 14px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          fontSize: '0.9rem',
          maxWidth: '180px',
          lineHeight: '1.4',
          color: '#334155',
        }}
      >
        {text}
      </div>

      {/* Shoe Image */}
      <img
        src={image}
        alt="sneaker feature"
        style={{
          maxHeight: '220px',
          objectFit: 'contain',
          transform: 'rotate(-3deg)',
        }}
      />
    </div>
  );
};

export default FloatingFeatureCard;
