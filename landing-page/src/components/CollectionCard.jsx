import React from 'react';

const CollectionCard = ({ image }) => {
  return (
    <div
      className="me-3"
      style={{
        width: '250px',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        flexShrink: 0
      }}
    >
      <img
        src={image}
        alt="collection"
        style={{
          width: '100%',
          height: '300px',
          objectFit: 'cover'
        }}
      />
    </div>
  );
};

export default CollectionCard;
