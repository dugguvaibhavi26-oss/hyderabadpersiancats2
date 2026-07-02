import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../Category.css';

const OFFER_AVATARS = [
  { id: '1', title: '<span style="font-size:1.4rem;font-weight:900;">25%</span><br/>OFF CAT FOOD', active: true, image: 'https://headsupfortails.com/cdn/shop/files/Cat_Food_mob_bc54cd31-3ef1-436a-927b-155b69ff7623_600x.png' },
  { id: '2', title: '<span style="font-size:1.4rem;font-weight:900;">25%</span><br/>OFF CAT TREATS', active: true, image: 'https://headsupfortails.com/cdn/shop/files/Cat_Treats_mob_95aff5f2-c1e1-4904-9d75-cfaa3268fa84_600x.png' },
  { id: '3', title: 'Cat Litter', active: false, image: 'https://headsupfortails.com/cdn/shop/files/09_Cat_Litter_mob_600x.png' },
  { id: '4', title: 'Grain Free', active: false, image: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Toys_mob_6965c8e0-1a0f-4ca5-8ebb-5f3ba94da082.webp' },
  { id: '5', title: 'Dog Bowls', active: false, image: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/05_Dog_Bowls_mob_600x.png' },
  { id: '6', title: 'Veterinary Food', active: false, image: 'https://headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp' },
];

const OFFER_BRANDS = [
  { id: '1', name: 'Whiskas', color: '#9d1976', logo: 'https://headsupfortails.com/cdn/shop/files/Whiskas_caa5a299-13ca-401a-b922-457ecbb22428_small.webp' },
  { id: '2', name: 'NutriMeow', color: '#dc2626', logo: 'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp' },
];

export default function OfferZone() {
  const { addToCart } = useCart();

  return (
    <div className="cat-page-container">
      
      {/* Delivery Banner */}
      <div style={{ padding: '12px 20px', background: '#f5f7fa', fontSize: '0.85rem', color: '#555', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ color: '#d92330', marginRight: '6px' }}>📍</span>
          Deliver to: <strong>Update Pincode</strong>
        </div>
        <div style={{ color: '#3b5998', fontWeight: 'bold', cursor: 'pointer' }}>Change</div>
      </div>

      {/* Breadcrumbs */}
      <div className="cat-breadcrumb">
        Home &nbsp;&gt;&nbsp; <strong>Hpc Outlet</strong>
      </div>
      
      {/* Hero Banner (Orange Pawday Sale) */}
      <div className="cat-hero-banner">
        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Pay_day_final_mob_88492fd1-25ee-46ad-b23b-2c6b36e24b73.webp" alt="UP TO 30% OFF Pawday Sale" />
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
      </div>

      {/* Circular Avatars */}
      <div className="cat-avatars-scroll">
        {OFFER_AVATARS.map(avatar => (
          <div key={avatar.id} className={`cat-avatar-item ${avatar.active ? 'active' : ''}`}>
            <div className="cat-avatar-circle" style={avatar.active ? {background: '#ff6b35'} : {}}>
              <img src={avatar.image} alt={avatar.title} style={avatar.active ? {opacity: 0.2} : {}}/>
              {avatar.active && (
                <div style={{position: 'absolute', color: '#fff', textAlign: 'center', lineHeight: '1', zIndex: 3}} dangerouslySetInnerHTML={{ __html: avatar.title }}></div>
              )}
            </div>
            {!avatar.active && <div className="cat-avatar-text" dangerouslySetInnerHTML={{ __html: avatar.title }}></div>}
          </div>
        ))}
      </div>

      {/* Large Brand Circles (2-column grid) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', padding: '20px' }}>
        {OFFER_BRANDS.map(brand => (
          <div key={brand.id} style={{
            background: brand.color,
            borderRadius: '50%',
            aspectRatio: '1',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '900', zIndex: 2 }}>{brand.name}</h2>
            <div style={{ position: 'absolute', top: 10, right: 10, color: '#fff' }}>♡</div>
          </div>
        ))}
      </div>

    </div>
  );
}
