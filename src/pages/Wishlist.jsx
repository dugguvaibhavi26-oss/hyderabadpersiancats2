import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import '../Checkout.css'; // Reusing some basic checkout styling

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { cart, addToCart } = useCart();

  return (
    <div className="checkout-page" style={{ maxWidth: '1000px' }}>
      <h1 className="checkout-header">Your Wishlist</h1>
      
      {wishlist.length === 0 ? (
        <div style={{textAlign: 'center', padding: '40px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)'}}>
          <h2 style={{ marginBottom: '15px' }}>Your wishlist is empty!</h2>
          <p style={{marginBottom: '30px', color: '#666'}}>Save your favorite items here while you shop.</p>
          <Link to="/categories" className="continue-shopping-btn">Explore Products</Link>
        </div>
      ) : (
        <div className="checkout-summary-section" style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
          <div className="summary-items">
            {wishlist.map((item, index) => {
              const isAddedToCart = cart.some(cartItem => cartItem.id === item.id);
              
              return (
                <div key={index} className="summary-item" style={{ alignItems: 'center' }}>
                  <img src={item.image || item.img || 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/default.png'} alt={item.title} className="summary-item-img" style={{ width: '80px', height: '80px' }} />
                  
                  <div className="summary-item-details">
                    <div className="summary-item-title" style={{ fontSize: '1.1rem' }}>{item.title}</div>
                    <div style={{fontSize: '0.9rem', color: '#666', marginBottom: '8px'}}>{item.brand || 'HPC'}</div>
                    <div className="summary-item-price" style={{ fontSize: '1.2rem', color: '#ff6b35' }}>
                      {typeof item.price === 'string' ? item.price : `₹${item.price}`}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '140px' }}>
                    <button 
                      onClick={() => {
                        if (!isAddedToCart) {
                          addToCart({ ...item, price: typeof item.price === 'number' ? `₹ ${item.price}` : item.price });
                        }
                      }}
                      style={{
                        padding: '10px',
                        background: isAddedToCart ? '#2c874a' : '#111',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: 'bold',
                        cursor: isAddedToCart ? 'default' : 'pointer'
                      }}
                    >
                      {isAddedToCart ? 'Added to Cart ✓' : 'Add to Cart'}
                    </button>
                    <button 
                      onClick={() => toggleWishlist(item)}
                      style={{
                        padding: '8px',
                        background: '#f5f5f5',
                        color: '#ff3333',
                        border: '1px solid #eee',
                        borderRadius: '6px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
