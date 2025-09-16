import React, { createContext, useState, useEffect } from 'react';

// Create the Cart Context
export const CartContext = createContext({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  getCartTotal: () => 0,
});

// CartProvider component to wrap around your app
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem('cartItems')) || []
  );

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add an item (or increase quantity if exists)
  const addToCart = (item) => {
    const existing = cartItems.find((ci) => ci.id === item.id);
    if (existing) {
      setCartItems((prev) =>
        prev.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        )
      );
    } else {
      setCartItems((prev) => [...prev, { ...item, quantity: 1 }]);
    }
  };

  // Remove one quantity of an item, or remove it entirely if quantity is 1
  const removeFromCart = (item) => {
    const existing = cartItems.find((ci) => ci.id === item.id);
    if (!existing) return;
    if (existing.quantity === 1) {
      setCartItems((prev) => prev.filter((ci) => ci.id !== item.id));
    } else {
      setCartItems((prev) =>
        prev.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity - 1 } : ci
        )
      );
    }
  };

  // Clear the entire cart
  const clearCart = () => setCartItems([]);

  // Compute total cost
  const getCartTotal = () =>
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, getCartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
};
