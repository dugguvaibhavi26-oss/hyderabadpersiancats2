import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCartClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      navigate('/checkout');
    };

    const handleWishlistClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      navigate('/wishlist');
    };

    // Use event delegation to catch clicks on these elements or their children
    const handleGlobalClick = (e) => {
      // Cart icons (desktop & mobile)
      if (e.target.closest('.header__icon--cart') || e.target.closest('.wh_cart') || e.target.closest('.MSH_Cart') || e.target.closest('[id^="cart-icon-bubble"]')) {
        handleCartClick(e);
      } 
      // Wishlist icons (desktop & mobile)
      else if (e.target.closest('.MSH_wishlistOuter') || e.target.closest('a[href*="wishlist"]')) {
        handleWishlistClick(e);
      }
      // Hamburger menu
      else if (e.target.closest('.openMenu') || e.target.closest('.MSH_menuOuter')) {
        e.preventDefault();
        e.stopPropagation();
        navigate('/hamburger-demo'); // Or we can open the MobileSidebar here
      }
    };

    document.addEventListener('click', handleGlobalClick, true);

    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, [navigate]);

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
