import React from 'react';
import '../Responsive.css';

const STORES = [
  { name: 'HPC Khan Market', address: 'Shop No. 23, Middle Lane, Khan Market, New Delhi', timing: '11:00 AM - 9:00 PM' },
  { name: 'HPC Indiranagar', address: '12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru', timing: '10:30 AM - 9:30 PM' },
  { name: 'HPC Bandra', address: 'Waterfield Road, Bandra West, Mumbai', timing: '11:00 AM - 9:00 PM' },
];

export default function StoreLocator() {
  return (
    <div className="store-locator-container" style={{ fontFamily: 'inherit' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 className="store-locator-title">Find a Store Near You</h1>
        <p style={{ color: '#666', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Visit our experiential stores with your pets for grooming, spa, and a wide range of premium products.
        </p>
      </div>

      <div className="store-grid">
        {STORES.map((store, idx) => (
          <div key={idx} style={{ 
            border: '1px solid #eaeaea', 
            borderRadius: '8px', 
            padding: '30px', 
            backgroundColor: '#fff', 
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            transition: 'transform 0.2s ease',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'none'}
          >
            <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#e42b26', marginBottom: '15px' }}>{store.name}</h2>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '15px' }}>
              <span style={{ fontSize: '1.2rem', marginTop: '2px' }}>📍</span>
              <p style={{ color: '#555', lineHeight: '1.5' }}>{store.address}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.2rem' }}>🕒</span>
              <p style={{ color: '#555', fontWeight: '500' }}>{store.timing}</p>
            </div>
            
            <button style={{ 
              marginTop: '25px', 
              width: '100%', 
              padding: '12px', 
              backgroundColor: '#333', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '4px', 
              fontWeight: 'bold', 
              cursor: 'pointer' 
            }}>
              GET DIRECTIONS
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
