import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../Product.css';

const MOCK_PRODUCT = {
  id: '1',
  title: 'NutriMeow Chicken In Gravy Wet Food For Adult Cat - 80 gm',
  brand: 'NutriMeow',
  rating: '5.0',
  bestseller: true,
  tag: 'Complete Meal',
  images: [
    'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742',
    'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742' // Duplicate for slider feel
  ],
  variants: [
    { id: 'v1', label: 'Chicken', image: 'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742' },
    { id: 'v2', label: 'Oceanfish', image: 'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742' },
    { id: 'v3', label: 'Salmon', image: 'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742' },
    { id: 'v4', label: 'Tuna', image: 'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742' },
  ],
  packSizes: [
    { id: 'p1', label: 'Pack Of 1', price: 65, mrp: 65, discount: null },
    { id: 'p6', label: 'Pack Of 6', price: 370.50, mrp: 390, discount: '5% OFF' },
    { id: 'p12', label: 'Pack Of 12', price: 717.60, mrp: 780, discount: '8% OFF' },
  ]
};

export default function Product() {
  const { productId } = useParams();
  const { cart, addToCart } = useCart();
  
  const [selectedVariant, setSelectedVariant] = useState(MOCK_PRODUCT.variants[0].id);
  const [selectedPack, setSelectedPack] = useState(MOCK_PRODUCT.packSizes[0]);

  return (
    <div className="prod-page-container">
      
      {/* Delivery / Pincode banner (static mock) */}
      <div style={{ padding: '12px 20px', background: '#f5f7fa', fontSize: '0.85rem', color: '#555', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ color: '#ff6b35', marginRight: '6px' }}>📍</span>
          Deliver to: <strong>Update Pincode</strong>
        </div>
        <div style={{ color: '#3b5998', fontWeight: 'bold', cursor: 'pointer' }}>Change</div>
      </div>

      {/* Hero Carousel Section */}
      <div style={{ position: 'relative', marginTop: '10px' }}>
        {MOCK_PRODUCT.bestseller && <div className="prod-bestseller-badge">Bestseller</div>}
        
        <div className="prod-floating-icons">
          <div className="prod-icon-btn">♡</div>
          <div className="prod-icon-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
          </div>
        </div>

        <div className="prod-hero-scroll">
          {MOCK_PRODUCT.images.map((img, idx) => (
            <div key={idx} className="prod-hero-slide">
              <div className="prod-image-card">
                <img src={img} alt={`${MOCK_PRODUCT.title} - \${idx + 1}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Header Info */}
      <div className="prod-header">
        <div className="prod-brand-row">
          <div className="prod-brand">{MOCK_PRODUCT.brand}</div>
          <div className="prod-rating"><span className="star">★</span>{MOCK_PRODUCT.rating}</div>
        </div>
        <h1 className="prod-title">{MOCK_PRODUCT.title}</h1>
        {MOCK_PRODUCT.tag && <div className="prod-tag-pill">{MOCK_PRODUCT.tag}</div>}
      </div>

      {/* Variant Selector */}
      <div className="prod-section">
        <div className="prod-section-title">Variant : <strong>{MOCK_PRODUCT.variants.find(v => v.id === selectedVariant)?.label}</strong></div>
        <div className="prod-variant-scroll">
          {MOCK_PRODUCT.variants.map(variant => (
            <div 
              key={variant.id} 
              className={`prod-variant-btn ${selectedVariant === variant.id ? 'selected' : ''}`}
              onClick={() => setSelectedVariant(variant.id)}
            >
              <div className="prod-variant-thumb">
                <img src={variant.image} alt={variant.label} />
              </div>
              <div className="prod-variant-name">{variant.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pack Size Selector */}
      <div className="prod-section">
        <div className="prod-section-title">Pack Size: <strong>{selectedPack.label}</strong></div>
        <div className="prod-pack-scroll">
          {MOCK_PRODUCT.packSizes.map(pack => (
            <div 
              key={pack.id} 
              className={`prod-pack-btn ${selectedPack.id === pack.id ? 'selected' : ''}`}
              onClick={() => setSelectedPack(pack)}
            >
              <div className="prod-pack-name">{pack.label}</div>
              {pack.discount ? (
                <>
                  <div className="prod-pack-price">₹{pack.price.toFixed(2)}</div>
                  <div className="prod-pack-mrp">MRP ₹{pack.mrp}</div>
                  <div className="prod-pack-discount">{pack.discount}</div>
                </>
              ) : (
                <div className="prod-pack-price">MRP ₹{pack.mrp}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="prod-bottom-bar">
        <div className="prod-bb-price-col">
          <div className="prod-bb-price">MRP ₹{selectedPack.price.toFixed(2).replace(/\.00$/, '')}</div>
          <div className="prod-bb-tax">Incl. of all taxes</div>
        </div>
        {cart.some(item => item.id === MOCK_PRODUCT.id) ? (
          <button 
            className="prod-bb-btn"
            style={{ backgroundColor: '#2c874a', border: 'none', color: 'white', fontWeight: 'bold' }}
            disabled
          >
            Added to Cart ✓
          </button>
        ) : (
          <button 
            className="prod-bb-btn"
            onClick={() => addToCart({ ...MOCK_PRODUCT, price: `₹ ${selectedPack.price}` })}
          >
            Add to Cart
          </button>
        )}
      </div>

    </div>
  );
}
