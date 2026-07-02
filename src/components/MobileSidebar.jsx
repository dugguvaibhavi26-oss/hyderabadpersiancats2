import React from 'react';
import '../MobileSidebar.css';

const MENU_LINKS = [
  { id: 1, title: 'Shop for Dogs', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Dog_icon_1.png', link: '/collections/dogs' },
  { id: 2, title: 'Shop for Cats', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Cat_icon_1.png', link: '/collections/cats' },
  { id: 3, title: 'Shop by Brands', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Brand_icon_1.png', link: '/pages/brands' },
  { id: 4, title: 'Fresh Food for Dogs', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/saras_icon.png', link: '/collections/saras-wholesome-fresh-dog-food' },
  { id: 5, title: 'Complete Meals for Cats', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/meowsi_icon.png', link: '/collections/cat-food' },
  { id: 6, title: 'Offer Zone', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/hpc_outlet.svg', link: '/offer-zone', badge: '60% Off' },
  { id: 7, title: 'HPC Spa', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/spa_icon.png', link: '/pages/pet-spa', badge: 'App Exclusive' },
  { id: 8, title: 'HPC Hub', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/hpc_hub.svg', link: '/pages/hpc-hub' },
  { id: 9, title: 'Store & Spa Locator', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Store_Spa_Locator.webp', link: '/pages/store-locator' },
  { id: 10, title: 'Become a Franchisee', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Franchise.png', link: '/pages/franchise' },
  { id: 11, title: 'Join our Birthday Club', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Birthday_club.png', link: '/pages/birthday-club' },
  { id: 12, title: 'Adopt Joy', icon: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Adopt_a_Pet.webp', link: '/pages/adopt', badge: 'NEW' },
];

const BRAND_LOGOS = [
  'https://headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp',
  'https://headsupfortails.com/cdn/shop/files/Hearty_02ba5bf2-0fd2-499f-b683-57569eecef34_small.webp',
  'https://headsupfortails.com/cdn/shop/files/NutriMeow_small.webp',
  'https://headsupfortails.com/cdn/shop/files/Dash_Dog_small.webp'
];

export default function MobileSidebar() {
  return (
    <div style={{ background: 'rgba(0,0,0,0.5)', width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 9999 }}>
      <div className="sidebar-container">
        
        {/* Header */}
        <div className="sidebar-header">
          Drool-worthy Treats!
        </div>

        {/* Links List */}
        <div className="sidebar-links">
          {MENU_LINKS.map(item => (
            <a href={item.link} key={item.id} className="sidebar-link-item">
              <img src={item.icon} alt="" className="sidebar-link-icon" />
              <div className="sidebar-link-text">
                {item.title}
                {item.badge && <span className="sidebar-badge">{item.badge}</span>}
              </div>
              <span className="sidebar-link-arrow">›</span>
            </a>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="sidebar-bottom-section">
          
          <div className="sidebar-brands">
            {BRAND_LOGOS.map((logo, index) => (
              <img key={index} src={logo} alt="brand" className="sidebar-brand-logo" />
            ))}
          </div>

          <div className="sidebar-footer-links">
            <a href="/pages/track-order" className="sidebar-footer-link">Track Order</a>
            <a href="/pages/contact-us" className="sidebar-footer-link">Contact Us</a>
            <a href="/pages/faqs" className="sidebar-footer-link">FAQs & Exchange Policy</a>
          </div>

        </div>

      </div>
    </div>
  );
}
