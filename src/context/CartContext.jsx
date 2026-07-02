import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    // Also try to update the cart bubble in the raw header HTML
    const bubble = document.querySelector('.cart-count-bubble span') || document.querySelector('.header__icon--cart .visually-hidden');
    if (bubble) {
      bubble.innerText = prev.length + 1;
      bubble.parentElement.classList.remove('hidden');
    }
    alert(`Added \${product.title} to cart!`);
  };

  const clearCart = () => {
    setCart([]);
    const bubble = document.querySelector('.cart-count-bubble span') || document.querySelector('.header__icon--cart .visually-hidden');
    if (bubble) {
      bubble.innerText = 0;
      bubble.parentElement.classList.add('hidden');
    }
  };

  const navigate = useNavigate();

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
