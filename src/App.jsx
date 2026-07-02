import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import StoreLocator from './pages/StoreLocator';
import Category from './pages/Category';
import Product from './pages/Product';
import GenericPage from './pages/GenericPage';
import Categories from './pages/Categories';
import OfferZone from './pages/OfferZone';
import MobileSidebar from './components/MobileSidebar';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';

export default function App() {
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);

    // Fix lazy loaded images globally
    const convertLazyImages = () => {
      document.querySelectorAll('img[data-src], source[data-srcset], img[data-srcset]').forEach(el => {
        if (el.dataset.src) {
          el.src = el.dataset.src;
          el.removeAttribute('data-src');
        }
        if (el.dataset.srcset) {
          el.srcset = el.dataset.srcset;
          el.removeAttribute('data-srcset');
        }
      });
    };

    convertLazyImages();
    
    // Watch for new images being added to the DOM
    const observer = new MutationObserver(convertLazyImages);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pages/store-locator" element={<StoreLocator />} />
        <Route path="/hamburger-demo" element={<MobileSidebar />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/offer-zone" element={<OfferZone />} />
        <Route path="/collections/:categoryId" element={<Category />} />
        <Route path="/products/:productId" element={<Product />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/wishlist" element={<Wishlist />} />
        {/* Fallbacks */}
        <Route path="/collections" element={<Category />} />
        <Route path="/products" element={<Product />} />
        <Route path="*" element={<GenericPage />} />
      </Routes>
    </Layout>
  );
}
