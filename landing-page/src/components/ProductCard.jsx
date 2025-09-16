import React, { useState, useContext } from 'react';
import { FaStar, FaHeart, FaShoppingCart } from 'react-icons/fa';
import { CartContext } from './CartContext';

const ProductCard = ({ id, image, title, price, reviews }) => {
  const { addToCart } = useContext(CartContext);
  const [hover, setHover] = useState(false);
  const [liked, setLiked] = useState(false);
  const [popping, setPopping] = useState(false); // ⭐ for animation

  const toggleLike = () => {
    setLiked(!liked);
    setPopping(true);
    setTimeout(() => setPopping(false), 300); // reset animation
  };

  return (
    <div
      className="card border-0 d-flex flex-column justify-content-between me-3 p-2 shadow-sm"
      style={{
        width: '100%',
        minWidth: '200px',
        maxWidth: '250px',
        borderRadius: '12px',
        height: '100%',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease',
        transform: hover ? 'scale(1.05)' : 'scale(1)',
        boxShadow: hover
          ? '0 8px 20px rgba(0, 0, 0, 0.15)'
          : '0 2px 8px rgba(0, 0, 0, 0.05)',
        backgroundColor: hover ? 'rgba(249, 115, 22, 0.08)' : '#fff',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Product Image + Favorite */}
      <div className="position-relative">
        <img
          src={image}
          className="card-img-top p-3"
          alt={title}
          style={{ height: '160px', objectFit: 'contain' }}
        />
        <FaHeart
          onClick={toggleLike}
          className="position-absolute top-0 end-0 m-2"
          style={{
            fontSize: '1.4rem',
            cursor: 'pointer',
            color: liked ? '#ff6b6b' : '#6c757d', // ⭐ lighter red
            transform: popping ? 'scale(1.4)' : 'scale(1)', // ⭐ pop effect
            transition: 'transform 0.3s ease, color 0.3s ease',
          }}
        />
      </div>

      {/* Card Body */}
      <div className="d-flex flex-column justify-content-between flex-grow-1 px-2 pb-2">
        <div>
          <div className="text-muted" style={{ fontSize: '0.75rem' }}>
            <FaStar className="text-warning me-1" />
            ({reviews} Reviews)
          </div>
          <h6 className="mt-1 mb-1">{title}</h6>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <strong>${price}</strong>
            <small className="text-muted">Sold Out 85%</small>
          </div>
        </div>

        {/* Cart Button */}
        <div className="text-end">
          <button
            onClick={() => addToCart({ id, image, title, price, reviews })}
            className="btn btn-sm"
            style={{
              backgroundColor: '#f97316',
              color: 'white',
              borderRadius: '8px',
            }}
          >
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
