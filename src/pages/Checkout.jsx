import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../Checkout.css';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);

  // Calculate totals
  const subtotal = cart.reduce((acc, item) => {
    // Basic cleanup of price string if needed, assuming item.price is a number or string
    const price = typeof item.price === 'string' ? parseFloat(item.price.replace(/[^0-9.]/g, '')) : (item.price || 500);
    return acc + price;
  }, 0);
  
  const shipping = subtotal > 1000 ? 0 : 50;
  const tax = subtotal * 0.18; // 18% GST mock
  const grandTotal = subtotal + shipping + tax;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    if (clearCart) {
      clearCart();
    }
  };

  if (isSuccess) {
    return (
      <div className="checkout-page">
        <div className="checkout-success">
          <div className="success-icon">🎉</div>
          <h1 className="success-title">Order Placed Successfully!</h1>
          <p className="success-message">Thank you for shopping at Hyderabad Persian Cats. Your furry friend will be thrilled!</p>
          <Link to="/" className="continue-shopping-btn">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1 className="checkout-header">Checkout</h1>
      
      {cart.length === 0 ? (
        <div style={{textAlign: 'center', padding: '40px'}}>
          <h2>Your cart is empty!</h2>
          <p style={{marginBottom: '20px'}}>Add some drool-worthy treats to checkout.</p>
          <Link to="/categories" className="continue-shopping-btn">Browse Categories</Link>
        </div>
      ) : (
        <div className="checkout-container">
          {/* Form Section */}
          <div className="checkout-form-section">
            <form onSubmit={handlePlaceOrder}>
              <h2 className="checkout-section-title">Contact Information</h2>
              <div className="form-group">
                <label>Email or mobile phone number</label>
                <input type="text" placeholder="Enter email or phone" required />
              </div>

              <h2 className="checkout-section-title" style={{marginTop: '40px'}}>Shipping Address</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="First Name" required />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Last Name" required />
                </div>
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" placeholder="Street address, apartment, suite, etc." required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" placeholder="City" required />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <select required>
                    <option value="">Select State</option>
                    <option value="MH">Maharashtra</option>
                    <option value="DL">Delhi</option>
                    <option value="KA">Karnataka</option>
                    <option value="TS">Telangana</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>PIN Code</label>
                  <input type="text" placeholder="PIN Code" required />
                </div>
              </div>

              <h2 className="checkout-section-title" style={{marginTop: '40px'}}>Payment Method</h2>
              <div className="form-group">
                <label>
                  <input type="radio" name="payment" value="card" defaultChecked /> Credit / Debit Card
                </label>
              </div>
              <div className="form-group">
                <label>
                  <input type="radio" name="payment" value="upi" /> UPI (Google Pay, PhonePe, Paytm)
                </label>
              </div>
              <div className="form-group">
                <label>
                  <input type="radio" name="payment" value="cod" /> Cash on Delivery (COD)
                </label>
              </div>

              <button type="submit" className="checkout-btn">Place Order - ₹{grandTotal.toFixed(2)}</button>
            </form>
          </div>

          {/* Summary Section */}
          <div className="checkout-summary-section">
            <h2 className="checkout-section-title">Order Summary ({cart.length} items)</h2>
            
            <div className="summary-items">
              {cart.map((item, index) => (
                <div key={index} className="summary-item">
                  <img src={item.image || item.img || 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/default.png'} alt={item.title} className="summary-item-img" />
                  <div className="summary-item-details">
                    <div className="summary-item-title">{item.title}</div>
                    <div style={{fontSize: '0.85rem', color: '#666', marginBottom: '5px'}}>{item.brand || 'HPC'}</div>
                    <div className="summary-item-price">₹{typeof item.price === 'string' ? parseFloat(item.price.replace(/[^0-9.]/g, '')) : (item.price || 500)}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-total-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-total-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-total-row">
                <span>Taxes (18%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-grand-total">
                <span>Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
