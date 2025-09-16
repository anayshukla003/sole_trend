import React from 'react';
import shoe1 from '../assets/shoe1.jpg';
import shoe2 from '../assets/shoe2.jpg';
import shoe3 from '../assets/shoe3.jpeg';

const SneakerTechnology = () => {
  const container = {
    padding: '10px 30px',
    backgroundColor: '#fff',
    textAlign: 'center',
  };

  const subtitle = {
    textTransform: 'uppercase',
    color: '#6b7280',
    letterSpacing: '2px',
    fontSize: '0.9rem',
    marginBottom: '10px',
  };

  const title = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: '50px',
  };

  const cardContainer = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
  };

  const card = {
    flex: '1 1 300px',
    backgroundColor: '#f9fafb',
    borderRadius: '20px',
    padding: '30px',
    position: 'relative',
    textAlign: 'left',
    maxWidth: '330px',
  };

  const image = {
    width: '100%',
    height: 'auto',
    objectFit: 'contain',
    marginTop: '30px',
  };

  const labelBox = {
    borderLeft: '2px solid #cbd5e1',
    paddingLeft: '12px',
    fontSize: '1rem',
    color: '#374151',
  };

  return (
    <div style={container}>
      <p style={subtitle}>TECHNOLOGY</p>
      <h2 style={title}>Details Down To Sneaker Level</h2>

      <div style={cardContainer}>
        {/* Card 1 */}
        <div style={card}>
          <div style={labelBox}>
            Padded Heel For <br /> Comfort And Grip
          </div>
          <img src={shoe1} alt="Shoe 1" style={image} />
        </div>

        {/* Card 2 */}
        <div style={card}>
          <div style={labelBox}>
            The Outsole Cutout Pattern,<br />
            Inspired By The Atoms Logo,<br />
            Helps Reduce The Shoe’s Weight
          </div>
          <img src={shoe2} alt="Shoe 2" style={image} />
        </div>

        {/* Card 3 */}
        <div style={card}>
          <div style={labelBox}>
            Square Eyelets <br /> Keep Your Flat Laces <br /> Neat And Stylish.
          </div>
          <img src={shoe3} alt="Shoe 3" style={image} />
        </div>
      </div>
    </div>
  );
};

export default SneakerTechnology;
