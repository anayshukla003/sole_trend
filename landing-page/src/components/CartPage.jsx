import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './CartPage.css';

const CartPage = () => {
  const { cartItems, removeFromCart, addToCart, clearCart, getCartTotal } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div className="container mt-5 cart-page">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <div className="py-5 cart-empty-state">
              <FaShoppingBag className="cart-empty-icon mb-3" />
              <h2 className="mb-3">Your Cart is Empty</h2>
              <p className="text-muted mb-4">Looks like you haven't added any products to your cart yet.</p>
              <Link to="/" className="btn btn-primary btn-lg continue-shopping-btn">
                <FaArrowLeft className="me-2" />
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item active">Shopping Cart</li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-lg-8">
          {/* Cart Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Shopping Cart ({cartItems.length} items)</h2>
            <button className="btn btn-outline-danger btn-sm" onClick={clearCart}>
              <FaTrash className="me-1" />
              Clear Cart
            </button>
          </div>

          {/* Cart Items */}
          {cartItems.map((item) => (
            <div key={item.id} className="card mb-3 shadow-sm border-0">
              <div className="row g-0">
                <div className="col-md-3">
                  <img
                    src={item.image}
                    className="img-fluid rounded-start"
                    alt={item.title}
                    style={{ 
                      height: '140px', 
                      objectFit: 'cover',
                      width: '100%'
                    }}
                  />
                </div>
                <div className="col-md-7">
                  <div className="card-body">
                    <h6 className="card-title fw-bold">{item.title}</h6>
                    <p className="card-text text-muted mb-2">${item.price}</p>
                    
                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center mb-2">
                      <span className="me-3 fw-semibold">Quantity:</span>
                      <div className="btn-group" role="group">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => removeFromCart(item)}
                          disabled={item.quantity <= 1}
                        >
                          <FaMinus />
                        </button>
                        <span className="btn btn-outline-light border-secondary text-dark px-3">
                          {item.quantity}
                        </span>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => addToCart(item)}
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="d-flex align-items-center">
                      <span className="text-muted me-2">Item Total:</span>
                      <strong className="text-primary">${item.price * item.quantity}</strong>
                    </div>
                  </div>
                </div>
                <div className="col-md-2 d-flex align-items-center justify-content-center">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      // Remove all quantities of this item
                      for (let i = 0; i < item.quantity; i++) {
                        removeFromCart(item);
                      }
                    }}
                    title="Remove all items"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-lg-4">
          {/* Order Summary */}
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title border-bottom pb-3 mb-3">Order Summary</h5>
              
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
                <span className="fw-semibold">${getCartTotal()}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping:</span>
                <span className="text-success">Free</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Tax:</span>
                <span className="fw-semibold">${(getCartTotal() * 0.08).toFixed(2)}</span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <strong>Total:</strong>
                <strong className="text-primary fs-5">${(getCartTotal() * 1.08).toFixed(2)}</strong>
              </div>

              <button className="btn btn-primary w-100 btn-lg mb-3">
                Proceed to Checkout
              </button>
              
              <Link to="/" className="btn btn-outline-secondary w-100">
                <FaArrowLeft className="me-2" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Security Badge */}
          <div className="card mt-3 border-0 bg-light">
            <div className="card-body text-center">
              <div className="mb-2">
                <span className="badge bg-success me-2">🔒 Secure</span>
                <span className="badge bg-info">🚚 Free Shipping</span>
              </div>
              <small className="text-muted">Your payment information is processed securely.</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
