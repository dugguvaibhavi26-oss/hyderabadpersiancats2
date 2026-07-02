import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import '../Category.css';

const CATEGORY_AVATARS = [
  { id: '1', title: 'Cat Dry\nFood', active: false, image: 'https://headsupfortails.com/cdn/shop/files/Cat_Food_mob_bc54cd31-3ef1-436a-927b-155b69ff7623_600x.png' },
  { id: '2', title: 'Cat Wet\nFood', active: true, image: 'https://headsupfortails.com/cdn/shop/files/Cat_Treats_mob_95aff5f2-c1e1-4904-9d75-cfaa3268fa84_600x.png' },
  { id: '3', title: 'Kitten\nFood', active: false, image: 'https://headsupfortails.com/cdn/shop/files/09_Cat_Litter_mob_600x.png' },
  { id: '4', title: 'Grain Free', active: false, image: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Toys_mob_6965c8e0-1a0f-4ca5-8ebb-5f3ba94da082.webp' },
  { id: '5', title: 'Veterinary\nFood', active: false, image: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/05_Dog_Bowls_mob_600x.png' },
  { id: '6', title: 'Combo\nValue Packs', active: false, image: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Dog_Treats_mob_7a28c5f9-db5c-4aab-b59f-d765a68bb01d_600x.png' },
];

const MOCK_PRODUCTS = [
  { 
    id: '1', 
    bestseller: false,
    brand: 'Whiskas',
    title: 'Whiskas Ocean Fish Dry Food For Kitten (2-12...', 
    price: 216,
    mrp: 230,
    discount: '(6%)',
    offer: 'Upto 16% + Extra 6% off >',
    rating: '4.91',
    variants: '450 g  + 3 more',
    image: 'https://headsupfortails.com/cdn/shop/files/Whiskas_caa5a299-13ca-401a-b922-457ecbb22428_small.webp?v=1766491376' 
  },
  { 
    id: '2', 
    bestseller: false,
    brand: 'NutriMeow',
    title: 'NutriMeow Adult Cat Food Trial Pack of 4 (80 gm each)', 
    price: 219,
    mrp: 260,
    discount: '(16%)',
    offer: 'Upto 15% off >',
    rating: '5.0',
    variants: 'Pack Of 4  + 1 more',
    image: 'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742' 
  },
  { 
    id: '3', 
    bestseller: false,
    brand: 'Royal Canin',
    title: 'Royal Canin Persian Adult Dry Cat Food', 
    price: 588.80,
    mrp: 640,
    discount: '(8%)',
    offer: 'Upto 12% + Extra 3% off >',
    rating: '4.93',
    variants: '400 g  + 5 more',
    image: 'https://headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp?v=1766491258' 
  },
  { 
    id: '4', 
    bestseller: true,
    brand: 'NutriMeow',
    title: 'NutriMeow Chicken In Gravy Wet Food For Adult...', 
    price: 65, 
    mrp: 65,
    discount: null,
    offer: 'Upto 10% off >',
    rating: '5.0',
    variants: 'Pack Of 1  + 3 more',
    image: 'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742' 
  },
];

const INLINE_BANNER = {
  image: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Pay_day_final_mob_88492fd1-25ee-46ad-b23b-2c6b36e24b73.webp?v=1782548225' // reusing this as mock
};

export default function Category() {
  const { categoryId } = useParams();
  const { cart, addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  
  const displayTitle = categoryId ? categoryId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Cat Food';

  return (
    <div className="cat-page-container">
      
      {/* Delivery Banner */}
      <div style={{ padding: '12px 20px', background: '#f5f7fa', fontSize: '0.85rem', color: '#555', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ color: '#ff6b35', marginRight: '6px' }}>📍</span>
          Deliver to: <strong>Update Pincode</strong>
        </div>
        <div style={{ color: '#3b5998', fontWeight: 'bold', cursor: 'pointer' }}>Change</div>
      </div>

      {/* Breadcrumbs */}
      <div className="cat-breadcrumb">
        Home &nbsp;&gt;&nbsp; <strong>{displayTitle}</strong>
      </div>
      
      {/* Hero Banner */}
      <div className="cat-hero-banner">
        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Pay_day_final_mob_88492fd1-25ee-46ad-b23b-2c6b36e24b73.webp?v=1782548225" alt="Pawday Sale" />
      </div>

      {/* Filter Pills */}
      <div className="cat-filters-scroll">
        <button className="cat-filter-pill active">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
          Filter(2)
        </button>
        <button className="cat-filter-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 11V3"></path><path d="M11 7L7 3 3 7"></path><path d="M17 13v8"></path><path d="M21 17l-4 4-4-4"></path></svg>
          Sort
        </button>
        <button className="cat-filter-pill">🎗 Bestseller</button>
        <button className="cat-filter-pill">🚀 New Arrival</button>
        <button className="cat-filter-pill">👍 Recommended</button>
      </div>

      {/* Circular Avatars */}
      <div className="cat-avatars-scroll">
        {CATEGORY_AVATARS.map(avatar => {
          const avatarSlug = avatar.title.replace(/[\n\s]+/g, '-').toLowerCase();
          const isActive = categoryId === avatarSlug;
          return { ...avatar, active: isActive, slug: avatarSlug };
        }).sort((a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0)).map(avatar => (
          <Link key={avatar.id} to={`/collections/${avatar.slug}`} className={`cat-avatar-item ${avatar.active ? 'active' : ''}`}>
            <div style={{ position: 'relative' }}>
              <div className="cat-avatar-circle">
                <img src={avatar.image} alt={avatar.title.replace('\n', ' ')} />
              </div>
              {avatar.active && <div className="cat-avatar-checkmark">✓</div>}
            </div>
            <div className="cat-avatar-text" dangerouslySetInnerHTML={{ __html: avatar.title.replace('\n', '<br/>') }}></div>
          </Link>
        ))}
      </div>

      {/* Product Grid */}
      <div className="cat-product-grid">
        {MOCK_PRODUCTS.map((product, index) => {
          
          // Inject inline banner after the 2nd product
          const isBannerNext = index === 1;
          const isAdded = cart.some(item => item.id === product.id);

          return (
            <React.Fragment key={product.id}>
              
              <div className="cat-product-card">
                {/* Top Badges */}
                {product.bestseller && <div className="cpc-bestseller-badge">Bestseller</div>}
                <div 
                  className="cpc-heart-icon" 
                  onClick={(e) => {
                    e.preventDefault();
                    toggleWishlist(product);
                  }}
                  style={{
                    color: wishlist.some(item => item.id === product.id) ? '#ff3333' : '#aaa',
                    cursor: 'pointer',
                    zIndex: 2,
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    fontSize: '1.2rem'
                  }}
                >
                  {wishlist.some(item => item.id === product.id) ? '❤️' : '♡'}
                </div>

                {/* Image & Add Button */}
                <Link to={`/products/${product.id}`} className="cpc-image-container">
                  <img src={product.image} alt={product.title} />
                  
                  <button 
                    className={`cpc-add-btn ${isAdded ? 'added' : ''}`}
                    onClick={(e) => { 
                      e.preventDefault(); 
                      if (!isAdded) {
                        addToCart({ ...product, price: `₹ ${product.price}` }); 
                      }
                    }}
                    style={isAdded ? { backgroundColor: '#2c874a', color: 'white', border: 'none', fontWeight: 'bold' } : {}}
                  >
                    {isAdded ? 'Added ✓' : 'Add'}
                  </button>
                </Link>

                {/* Details */}
                <Link to={`/products/${product.id}`} className="cpc-details" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="cpc-rating">★ {product.rating}</div>
                  <div className="cpc-brand">{product.brand}</div>
                  <div className="cpc-title">{product.title}</div>
                  <div className="cpc-variants">{product.variants}</div>
                  
                  {/* Rich Pricing Row */}
                  <div className="cpc-price-row">
                    <span className="cpc-price">₹{product.price}</span>
                    {product.mrp > product.price && <span className="cpc-mrp">₹{product.mrp}</span>}
                    {product.discount && <span className="cpc-discount">{product.discount}</span>}
                  </div>
                  
                  {/* Green Offer Text */}
                  {product.offer && <div className="cpc-offer-text">{product.offer}</div>}
                </Link>
              </div>

              {/* Conditionally Render Banner */}
              {isBannerNext && (
                <div className="cat-inline-banner">
                  <img src={INLINE_BANNER.image} alt="Promotional Banner" />
                </div>
              )}

            </React.Fragment>
          );
        })}
      </div>

    </div>
  );
}
