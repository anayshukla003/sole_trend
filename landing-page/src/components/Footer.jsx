import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: '#000',
        color: '#fff',
        paddingTop: '60px',
        borderTopLeftRadius: '20px',
        borderTopRightRadius: '20px',
        fontFamily: 'sans-serif',
      }}
    >
      <div className="container pb-4 border-bottom border-secondary">
        <div className="row gy-5 align-items-start">
          {/* Left Column */}
          <div className="col-md-6">
            <h2
              className="fw-bold"
              style={{
                fontSize: '2.5rem',
                lineHeight: '1.2',
              }}
            >
              ARE YOU <br /> INTERESTED?
            </h2>
          </div>

          {/* Right Column */}
          <div className="col-md-6 d-flex flex-column align-items-md-end">
            {/* Brand */}
            <div className="d-flex align-items-center gap-2 mb-2" style={{ fontSize: '24px', fontWeight: '600' }}>
              <span style={{ color: '#f97316', fontSize: '28px' }}>S</span> <span>SoleTrend</span>
            </div>

            {/* Navigation Links */}
            <div className="d-flex flex-column gap-2 mt-2 padding-right-8">
              {['Shop', 'About', 'Blog', 'Contact'].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-decoration-none"
                  style={{ color: '#aaa', fontSize: '15px' }}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Social Icons */}
            <div className="d-flex flex-wrap gap-2 mt-4 justify-content-md-end justify-content-start">
              {[FaFacebookF, FaInstagram, FaTwitter, FaPinterestP].map((Icon, index) => (
                <div
                  key={index}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid #555',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  <Icon />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center text-secondary py-3" style={{ fontSize: '13px' }}>
        © Sneaker Shoes Sales 2025 – All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
