import React, { useState } from 'react';
import shoe8 from '../assets/shoe8.jpg';
import shoe2 from '../assets/shoe2.jpg';
import shoe5 from '../assets/shoe5.webp';
import shoe6 from '../assets/shoe6.jpeg';
import shoe11 from '../assets/shoe11.png';
import shoe15 from '../assets/shoe15.jpg';
import 'bootstrap/dist/css/bootstrap.min.css';

const allProducts = [
  {
    id: 1, name: "Running Shoe", category: "Running", price: 2999, brand: "Nike", size: 8, image: shoe15,
  },
  {
    id: 2, name: "Casual Sneaker", category: "Casual", price: 3499, brand: "Adidas", size: 9, image: shoe2,
  },
  {
    id: 3, name: "High-top Sneaker", category: "Sneakers", price: 3999, brand: "Nike", size: 10, image: shoe5,
  },
  {
    id: 4, name: "Trail Runner", category: "Running", price: 2799, brand: "Adidas", size: 7, image: shoe11,
  },
  {
    id: 5, name: "Street Casual", category: "Casual", price: 3199, brand: "Reebok", size: 9, image: shoe6,
  },
  {
    id: 6, name: "Classic Sneaker", category: "Sneakers", price: 3599, brand: "Adidas", size: 8, image: shoe8,
  },
];

const MenFootwear = () => {
  const [showFilters, setShowFilters] = useState(false);

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState(5000);
  const [brandFilter, setBrandFilter] = useState("All");
  const [sizeFilter, setSizeFilter] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  const toggleFilters = () => setShowFilters(!showFilters);

  // Filter logic (without color)
  let filtered = allProducts.filter(product => {
    const matchCategory = categoryFilter === "All" || product.category === categoryFilter;
    const matchPrice = product.price <= priceFilter;
    const matchBrand = brandFilter === "All" || product.brand === brandFilter;
    const matchSize = sizeFilter === "All" || product.size.toString() === sizeFilter;
    return matchCategory && matchPrice && matchBrand && matchSize;
  });

  // Sorting logic
  if (sortOption === "priceLow") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOption === "priceHigh") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOption === "nameAZ") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center">Men's Footwear Collection</h2>

      {/* Filter Toggle Button */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <button className="btn btn-outline-dark" onClick={toggleFilters}>
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
        <span className="text-muted">{filtered.length} product(s) found</span>
      </div>

      {/* Collapsible Filters */}
      {showFilters && (
        <div className="row mb-4 g-3 border rounded p-3 bg-light">
          <div className="col-md-3">
            <label className="form-label fw-bold">Category</label>
            <select className="form-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
              <option>All</option>
              <option>Running</option>
              <option>Casual</option>
              <option>Sneakers</option>
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label fw-bold">Brand</label>
            <select className="form-select" value={brandFilter} onChange={e => setBrandFilter(e.target.value)}>
              <option>All</option>
              <option>Nike</option>
              <option>Adidas</option>
              <option>Puma</option>
              <option>Reebok</option>
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label fw-bold">Size</label>
            <select className="form-select" value={sizeFilter} onChange={e => setSizeFilter(e.target.value)}>
              <option>All</option>
              <option>7</option>
              <option>8</option>
              <option>9</option>
              <option>10</option>
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label fw-bold">Max Price: ₹{priceFilter}</label>
            <input
              type="range"
              className="form-range"
              min="2000"
              max="5000"
              step="100"
              value={priceFilter}
              onChange={e => setPriceFilter(Number(e.target.value))}
            />
          </div>

          <div className="col-md-2">
            <label className="form-label fw-bold">Sort By</label>
            <select className="form-select" value={sortOption} onChange={e => setSortOption(e.target.value)}>
              <option value="default">Default</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="nameAZ">Name A-Z</option>
            </select>
          </div>
        </div>
      )}

      {/* Product Grid */}
      <div className="row g-4">
        {filtered.length > 0 ? (
          filtered.map(product => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  style={{ objectFit: 'cover', height: '200px' }}
                />
                <div className="card-body text-center">
                  <h6 className="card-title">{product.name}</h6>
                  <p className="text-muted mb-1">{product.brand} - Size {product.size}</p>
                  <p className="text-muted">₹{product.price}</p>
                  <button className="btn btn-dark btn-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center">
            <p className="text-muted">No products match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenFootwear;
