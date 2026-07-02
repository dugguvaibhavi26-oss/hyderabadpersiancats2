import React from 'react';
import { Link } from 'react-router-dom';

const DOG_ESSENTIALS = [
  { id: '1', title: 'Dry Food', img: 'https://headsupfortails.com/cdn/shop/files/Pedigree_cf0abab1-d15e-4709-aca2-64447098c1db_small.webp' },
  { id: '2', title: 'Wet Food', img: 'https://headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp' },
  { id: '3', title: 'Grain-Free Food', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Saras_Wholesome_Food_e98d8515-7c28-4865-9da1-46527afa9353.webp' },
  { id: '4', title: 'Puppy Food', img: 'https://headsupfortails.com/cdn/shop/files/Hearty_02ba5bf2-0fd2-499f-b683-57569eecef34_small.webp' },
  { id: '5', title: 'Senior Food', img: 'https://headsupfortails.com/cdn/shop/files/Farmina_894f236e-71e5-4823-ae2d-28bc9701086a_small.webp' },
  { id: '6', title: 'Veterinary Food', img: 'https://headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp' },
  { id: '7', title: 'Supplements', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/05_Dog_Bowls_mob_600x.png' },
  { id: '8', title: 'All Dog Food', img: 'https://headsupfortails.com/cdn/shop/files/Pedigree_cf0abab1-d15e-4709-aca2-64447098c1db_small.webp' },
];

const DOG_TREATS = [
  { id: '1', title: 'Crunchy Treats', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Saras_Wholesome_Food_e98d8515-7c28-4865-9da1-46527afa9353.webp' },
  { id: '2', title: 'Chew Treats', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Yakies_for_dogs.webp' },
  { id: '3', title: 'Training Treats', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_toys_79bf694c-2c5c-4f18-8cac-626ccf76c503.webp' },
  { id: '4', title: 'All Dog Treats', img: 'https://headsupfortails.com/cdn/shop/files/Sheba_b787d1ef-c44b-4dee-bcbc-09432205be1e_small.webp' },
  { id: '5', title: 'Plush Toys', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Toys_mob_6965c8e0-1a0f-4ca5-8ebb-5f3ba94da082.webp' },
  { id: '6', title: 'Tough Toys', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_litter_f732e199-99e6-47f2-9157-c35a0421f10a.webp' },
  { id: '7', title: 'Fetch Toys', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_toys_79bf694c-2c5c-4f18-8cac-626ccf76c503.webp' },
  { id: '8', title: 'All Dog Toys', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Toys_mob_6965c8e0-1a0f-4ca5-8ebb-5f3ba94da082.webp' },
];

const DOG_BRANDS = [
  { id: '1', name: 'Royal Canin', img: 'https://headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp' },
  { id: '2', name: 'Farmina', img: 'https://headsupfortails.com/cdn/shop/files/Farmina_894f236e-71e5-4823-ae2d-28bc9701086a_small.webp' },
  { id: '3', name: 'Pedigree', img: 'https://headsupfortails.com/cdn/shop/files/Pedigree_cf0abab1-d15e-4709-aca2-64447098c1db_small.webp' },
  { id: '4', name: 'Saras', img: 'https://headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp' },
];

const DOG_SUMMER = [
  { id: '1', title: 'Explorer Mode', img: 'https://headsupfortails.com/cdn/shop/files/Cat_Treats_mob_95aff5f2-c1e1-4904-9d75-cfaa3268fa84_600x.png' },
  { id: '2', title: 'Nap-Ready', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Adopt_a_Pet.webp' },
  { id: '3', title: 'Cool Tees', img: 'https://headsupfortails.com/cdn/shop/files/09_Cat_Litter_mob_600x.png' },
  { id: '4', title: 'Breezy Dresses', img: 'https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Learn_With_HPC_e0fe8df1-9456-47ef-a255-78bec3f3acae.webp' },
];

export default function DogsTab() {
  return (
    <div className="custom-tab-container">
      {/* 1. Top Hero Banner */}
      <div className="deals-grid" style={{ paddingTop: '20px' }}>
        <Link to="/collections/dog-food" className="deal-card">
          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/CLH_for_dogs.webp?v=1742375228" alt="Dog Food" />
        </Link>
        <Link to="/collections/dog-treats" className="deal-card">
          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Yakies_for_dogs.webp?v=1742375228" alt="Dog Treats" />
        </Link>
      </div>

      {/* 2. HPC Express Promo */}
      <div className="promo-banner-full" style={{ marginTop: '20px' }}>
        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Store_Spa_Locator.webp" alt="HPC Express" style={{ border: '2px solid #ff6b35' }}/>
      </div>

      {/* 3. Food Essentials (8-grid) */}
      <h2 className="section-title">Food Essentials</h2>
      <div className="grid-8-item">
        {DOG_ESSENTIALS.map(item => (
          <Link to="/collections/dog-food" key={item.id} className="grid-8-card">
            <div className="grid-8-img"><img src={item.img} alt={item.title}/></div>
            <div className="grid-8-text">{item.title}</div>
          </Link>
        ))}
      </div>

      {/* 4. Where Curious Dogs Shop (Banner) */}
      <h2 className="section-title">Where Curious Dogs Shop</h2>
      <div className="promo-banner-full">
        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Adopt_a_Pet.webp" alt="Cool Dog Summer" />
      </div>

      {/* 5. Treats & Toys Corner (8-grid) */}
      <h2 className="section-title">Treats & Toys Corner</h2>
      <div className="grid-8-item">
        {DOG_TREATS.map(item => (
          <Link to="/collections/dog-treats" key={item.id} className="grid-8-card">
            <div className="grid-8-img"><img src={item.img} alt={item.title}/></div>
            <div className="grid-8-text">{item.title}</div>
          </Link>
        ))}
      </div>

      {/* 6. Birthday Club Banner */}
      <div className="promo-banner-full">
        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Pay_day_final_mob_88492fd1-25ee-46ad-b23b-2c6b36e24b73.webp?v=1782548225" alt="Perfect Birthday" />
      </div>

      {/* 7. Summer Made for Dogs (4-large-grid) */}
      <h2 className="section-title">A Summer Made for Dogs</h2>
      <div className="grid-4-large">
        {DOG_SUMMER.map(item => (
          <Link to="/collections/dog-apparel" key={item.id} className="grid-4-card">
            <div className="grid-4-img"><img src={item.img} alt={item.title}/></div>
            <div className="grid-4-text">{item.title}</div>
          </Link>
        ))}
      </div>

      {/* 8. Shop By Brand (Carousel) */}
      <h2 className="section-title">Shop By Brand</h2>
      <div className="brand-carousel-scroll">
        {DOG_BRANDS.map(brand => (
          <Link to={`/collections/${brand.name.toLowerCase().replace(' ', '-')}`} key={brand.id} className="brand-card">
            <div className="brand-circle"><img src={brand.img} alt={brand.name}/></div>
            <button className="brand-shop-btn">Shop Now</button>
          </Link>
        ))}
      </div>
    </div>
  );
}
