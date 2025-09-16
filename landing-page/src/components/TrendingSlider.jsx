// src/components/TrendingSlider.jsx
import React, { useRef } from 'react';
import ProductCard from './ProductCard';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const TrendingSlider = ({ products }) => {

  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Trending Products</h3>
        <div>
          <button onClick={scrollLeft} className="btn btn-light me-2">
            <FaArrowLeft />
          </button>
          <button onClick={scrollRight} className="btn btn-light">
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Slider Row */}
      <div
        className="d-flex overflow-auto pb-3"
        ref={scrollRef}
        style={{ scrollSnapType: 'x mandatory', gap: '20px' }}
      >
        {products.map((product, index) => (
          <div
            key={index}
            className="flex-shrink-0"
            style={{ scrollSnapAlign: 'start', width: '230px' }}
          >
            <ProductCard {...product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingSlider;
