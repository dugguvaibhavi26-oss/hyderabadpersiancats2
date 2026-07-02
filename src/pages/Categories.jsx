import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Categories.css';

// --- DOG DATA ---
const DOG_NEW_ARRIVALS = [
  { id: '1', title: 'Walk Gear', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/CLH_for_dogs.webp', link: '/collections/walk-gear' },
  { id: '2', title: 'Beds & Mats', img: 'https://headsupfortails.com/cdn/shop/files/dog-beds-mats_small.webp', link: '/collections/dog-beds' },
  { id: '3', title: 'T-Shirts', img: 'https://headsupfortails.com/cdn/shop/files/dog-tshirts_small.webp', link: '/collections/dog-tshirts' },
  { id: '4', title: 'Dresses', img: 'https://headsupfortails.com/cdn/shop/files/dog-dresses_small.webp', link: '/collections/dog-dresses' },
];

const DOG_FOOD_ESSENTIALS = [
  { id: '1', title: 'All Dog Food', img: 'https://headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp', link: '/collections/dog-food' },
  { id: '2', title: 'Dry Food', img: 'https://headsupfortails.com/cdn/shop/files/Farmina_894f236e-71e5-4823-ae2d-28bc9701086a_small.webp', link: '/collections/dry-dog-food' },
  { id: '3', title: 'Wet Food', img: 'https://headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp', link: '/collections/wet-dog-food' },
  { id: '4', title: 'Grain Free', img: 'https://headsupfortails.com/cdn/shop/files/Pedigree_cf0abab1-d15e-4709-aca2-64447098c1db_small.webp', link: '/collections/gluten-and-grain-free-dog-food' },
  { id: '5', title: "Sara's Wholesome", img: 'https://headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp', link: '/collections/saras-wholesome-fresh-dog-food' },
  { id: '6', title: 'Puppy Food', img: 'https://headsupfortails.com/cdn/shop/files/Hearty_02ba5bf2-0fd2-499f-b683-57569eecef34_small.webp', link: '/collections/all-puppy-food' },
  { id: '7', title: 'Veterinary', img: 'https://headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp', link: '/collections/dog-veterinary-food' },
  { id: '8', title: 'Toppers', img: 'https://headsupfortails.com/cdn/shop/files/Farmina_894f236e-71e5-4823-ae2d-28bc9701086a_small.webp', link: '/collections/food-toppers-gravy' },
];

const DOG_TOYS = [
  { id: '1', title: 'Chew Toys', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Chew_Toys_for_dogs.webp', link: '/collections/chew-toys' },
  { id: '2', title: 'Plush Toys', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Plush_Toys_for_dogs.webp', link: '/collections/plush-toys' },
  { id: '3', title: 'Balls', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Balls_for_dogs.webp', link: '/collections/balls' },
  { id: '4', title: 'Interactive', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Interactive_Toys_for_dogs.webp', link: '/collections/interactive-toys' },
];

const DOG_TREATS = [
  { id: '1', title: 'Biscuits', img: 'https://headsupfortails.com/cdn/shop/files/biscuits_dog.webp', link: '/collections/dog-biscuits' },
  { id: '2', title: 'Natural Treats', img: 'https://headsupfortails.com/cdn/shop/files/natural_treats_dog.webp', link: '/collections/natural-treats' },
  { id: '3', title: 'Dental Chews', img: 'https://headsupfortails.com/cdn/shop/files/dental_chews_dog.webp', link: '/collections/dental-chew' },
  { id: '4', title: 'Soft Chews', img: 'https://headsupfortails.com/cdn/shop/files/soft_chews_dog.webp', link: '/collections/dog-chews' },
];

const DOG_SUMMER_PICKS = [
  { id: '1', title: 'Shampoo', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Saras_Wholesome_Food_e98d8515-7c28-4865-9da1-46527afa9353.webp', link: '/collections/dog-shampoos-conditioners' },
  { id: '2', title: 'Treats', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Yakies_for_dogs.webp', link: '/collections/dog-treats' },
  { id: '3', title: 'Supplements', img: 'https://headsupfortails.com/cdn/shop/files/supplements_dog.webp', link: '/collections/dog-supplements' },
  { id: '4', title: 'Cooling Mats', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/05_Dog_Bowls_mob_600x.png', link: '/collections/pet-mats' },
];


// --- CAT DATA ---
const CAT_NEW_ARRIVALS = [
  { id: '1', title: 'Collars', img: 'https://headsupfortails.com/cdn/shop/files/cat-collars_small.webp', link: '/collections/cat-collars' },
  { id: '2', title: 'Beds & Mats', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_litter_f732e199-99e6-47f2-9157-c35a0421f10a.webp', link: '/collections/cat-beds' },
  { id: '3', title: 'Scratchers', img: 'https://headsupfortails.com/cdn/shop/files/cat-scratchers_small.webp', link: '/collections/cat-scratchers' },
  { id: '4', title: 'Bowls', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Toys_mob_6965c8e0-1a0f-4ca5-8ebb-5f3ba94da082.webp', link: '/collections/cat-bowls' },
];

const CAT_FOOD_ESSENTIALS = [
  { id: '1', title: 'All Cat Food', img: 'https://headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp', link: '/collections/cat-food' },
  { id: '2', title: 'Dry Food', img: 'https://headsupfortails.com/cdn/shop/files/Farmina_894f236e-71e5-4823-ae2d-28bc9701086a_small.webp', link: '/collections/dry-cat-food' },
  { id: '3', title: 'Wet Food', img: 'https://headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp', link: '/collections/wet-cat-food' },
  { id: '4', title: 'Grain Free', img: 'https://headsupfortails.com/cdn/shop/files/Pedigree_cf0abab1-d15e-4709-aca2-64447098c1db_small.webp', link: '/collections/grain-free-cat-food' },
  { id: '5', title: 'Kitten Food', img: 'https://headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp', link: '/collections/kitten-food' },
  { id: '6', title: 'Veterinary', img: 'https://headsupfortails.com/cdn/shop/files/Hearty_02ba5bf2-0fd2-499f-b683-57569eecef34_small.webp', link: '/collections/cat-veterinary-food' },
];

const CAT_TOYS = [
  { id: '1', title: 'Teaser Wands', img: 'https://headsupfortails.com/cdn/shop/files/cat-wands.webp', link: '/collections/teaser-wands' },
  { id: '2', title: 'Catnip Toys', img: 'https://headsupfortails.com/cdn/shop/files/catnip-toys.webp', link: '/collections/catnip-toys' },
  { id: '3', title: 'Interactive', img: 'https://headsupfortails.com/cdn/shop/files/interactive-cat-toys.webp', link: '/collections/interactive-cat-toys' },
  { id: '4', title: 'Plush Toys', img: 'https://headsupfortails.com/cdn/shop/files/plush-cat-toys.webp', link: '/collections/plush-cat-toys' },
];

const CAT_TREATS = [
  { id: '1', title: 'Lickable', img: 'https://headsupfortails.com/cdn/shop/files/lickable_cat_treats.webp', link: '/collections/lickable-cat-treats' },
  { id: '2', title: 'Crunchy', img: 'https://headsupfortails.com/cdn/shop/files/crunchy_cat_treats.webp', link: '/collections/crunchy-cat-treats' },
  { id: '3', title: 'Soft Chews', img: 'https://headsupfortails.com/cdn/shop/files/soft_cat_treats.webp', link: '/collections/soft-cat-treats' },
  { id: '4', title: 'Jerky', img: 'https://headsupfortails.com/cdn/shop/files/jerky_cat_treats.webp', link: '/collections/cat-jerky-treats' },
];

const CAT_SUMMER_PICKS = [
  { id: '1', title: 'Litter', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_litter_f732e199-99e6-47f2-9157-c35a0421f10a.webp', link: '/collections/cat-litter' },
  { id: '2', title: 'Grooming', img: 'https://headsupfortails.com/cdn/shop/files/cat-grooming.webp', link: '/collections/cat-grooming' },
  { id: '3', title: 'Toys', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_toys_79bf694c-2c5c-4f18-8cac-626ccf76c503.webp', link: '/collections/cat-toys' },
  { id: '4', title: 'Water Fountains', img: 'https://headsupfortails.com/cdn/shop/files/cat-fountains.webp', link: '/collections/water-fountains' },
];


export default function Categories() {
  const [activeTab, setActiveTab] = useState('dogs');

  // Select the appropriate data based on active tab
  const newArrivals = activeTab === 'dogs' ? DOG_NEW_ARRIVALS : CAT_NEW_ARRIVALS;
  const foodEssentials = activeTab === 'dogs' ? DOG_FOOD_ESSENTIALS : CAT_FOOD_ESSENTIALS;
  const toys = activeTab === 'dogs' ? DOG_TOYS : CAT_TOYS;
  const treats = activeTab === 'dogs' ? DOG_TREATS : CAT_TREATS;
  const summerPicks = activeTab === 'dogs' ? DOG_SUMMER_PICKS : CAT_SUMMER_PICKS;

  return (
    <div className="categories-page">
      
      {/* Delivery Banner (Mimicking the screenshot header) */}
      <div style={{ padding: '12px 20px', background: '#f5f7fa', fontSize: '0.85rem', color: '#555', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ color: '#ff6b35', marginRight: '6px' }}>📍</span>
          Deliver to: <strong>Update Pincode</strong>
        </div>
        <div style={{ color: '#3b5998', fontWeight: 'bold', cursor: 'pointer' }}>Change</div>
      </div>

      {/* Tabs */}
      <div className="categories-tabs">
        <div 
          className={`categories-tab ${activeTab === 'dogs' ? 'active' : ''}`}
          onClick={() => setActiveTab('dogs')}
        >
          Dogs
        </div>
        <div 
          className={`categories-tab ${activeTab === 'cats' ? 'active' : ''}`}
          onClick={() => setActiveTab('cats')}
        >
          Cats
        </div>
      </div>

      {/* Content */}
      <div className="categories-content">
        
        {/* New Arrivals */}
        <h2 className="categories-section-title">New Arrivals</h2>
        <div className="cat-new-arrivals">
          {newArrivals.map(item => (
            <Link to={item.link} key={item.id} className="cna-card">
              <div className="cna-img"><img src={item.img} alt={item.title}/></div>
              <div className="cna-text">{item.title}</div>
            </Link>
          ))}
        </div>

        {/* Food Essentials */}
        <h2 className="categories-section-title">Food Essentials</h2>
        <div className="cat-food-essentials">
          {foodEssentials.map(item => (
            <Link to={item.link} key={item.id} className="cfe-card">
              <div className="cfe-img"><img src={item.img} alt={item.title}/></div>
              <div className="cfe-text">{item.title}</div>
            </Link>
          ))}
        </div>

        {/* Toys */}
        <h2 className="categories-section-title">Toys</h2>
        <div className="cat-new-arrivals">
          {toys.map(item => (
            <Link to={item.link} key={item.id} className="cna-card">
              <div className="cna-img" style={{background: '#eef2f5'}}><img src={item.img} alt={item.title} style={{objectFit: 'contain', padding: '10px'}}/></div>
              <div className="cna-text">{item.title}</div>
            </Link>
          ))}
        </div>

        {/* Treats */}
        <h2 className="categories-section-title">Treats & Chews</h2>
        <div className="cat-new-arrivals">
          {treats.map(item => (
            <Link to={item.link} key={item.id} className="cna-card">
              <div className="cna-img" style={{background: '#fdf5e6'}}><img src={item.img} alt={item.title} style={{objectFit: 'contain', padding: '10px'}}/></div>
              <div className="cna-text">{item.title}</div>
            </Link>
          ))}
        </div>

        {/* Top Summer Picks */}
        <h2 className="categories-section-title">Top Summer Picks</h2>
        <div className="cat-summer-picks">
          {summerPicks.map(item => (
            <Link to={item.link} key={item.id} className="csp-card">
              <div className="csp-img-container">
                <div className="csp-bg-triangle"></div>
                <img src={item.img} alt={item.title}/>
              </div>
              <div className="csp-text">{item.title}</div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
