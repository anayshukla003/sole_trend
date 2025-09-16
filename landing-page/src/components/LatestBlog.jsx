// src/pages/LatestBlog.jsx
import React from 'react';
import shoe10 from '../assets/shoe10.webp';
import shoe12 from '../assets/shoe12.avif';

const LatestBlog = () => {
  return (
    <div
      className="w-100"
      style={{
        backgroundColor: '#f5f5f5',
        borderTopLeftRadius: '30px',
        borderTopRightRadius: '30px',
        overflow: 'hidden', // Ensures border radius clipping
      }}
    >
      <div className="container py-5">
        <div className="row g-5 align-items-start">
          
          {/* Left Section: Title + Paragraph + Images */}
          <div className="col-lg-7">
            {/* Heading and description */}
            <div className="d-flex align-items-start flex-wrap gap-3 mb-4">
              <h2
                className="fw-bold"
                style={{ fontSize: '2.5rem', color: '#111827' }}
              >
                Latest Blog Posts
              </h2>
              <span
                style={{
                  fontSize: '1.8rem',
                  color: '#9ca3af',
                  fontWeight: 'bold',
                  paddingTop: '6px',
                }}
              >
                ||
              </span>
              <p
                className="text-muted mb-0"
                style={{ maxWidth: '450px' }}
              >
                Step into style with our latest shoe arrivals! Explore trendy sneakers,
                elegant heels, and comfortable boots. Find your perfect pair and walk
                confidently with our curated collection.
              </p>
            </div>

            {/* Blog Images */}
            <div className="row g-3">
              <div className="col-6">
                <img
                  src={shoe10}
                  alt="Nike lifestyle shoe"
                  className="img-fluid rounded shadow-sm"
                  style={{
                    height: '180px',
                    objectFit: 'contain',
                    width: '100%',
                  }}
                />
              </div>
              <div className="col-6">
                <img
                  src={shoe12}
                  alt="Adidas lifestyle shoe"
                  className="img-fluid rounded shadow-sm"
                  style={{
                    height: '180px',
                    objectFit: 'contain',
                    width: '100%',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Section: Blog Titles */}
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-3 mt-lg-5 mt-4">
              <span style={{ fontSize: '2rem', color: '#d1d5db' }}>
                Nike Air Max
              </span>
              <span
                style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#111827',
                  textDecoration: 'underline',
                  textUnderlineOffset: '10px',
                }}
              >
                Adidas Superstar
              </span>
              <span style={{ fontSize: '2rem', color: '#d1d5db' }}>
                Jordan Retro
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LatestBlog;
