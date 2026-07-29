import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = ({ onCartClick, onWishlistClick, onHomeClick }) => {
  const { cartItemsCount } = useCart();
  const { wishlistItems } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
      </button>
      <div className="navbar-brand" onClick={onHomeClick}>
        <svg className="navbar-logo-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <span className="navbar-logo">ShopHub</span>
      </div>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <button className="nav-link-btn" onClick={() => { onHomeClick(); setMenuOpen(false); }}>Home</button>
        <button className="nav-link-btn" onClick={() => { const el = document.getElementById('products'); if (el) el.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); }}>Products</button>
        <button className="nav-link-btn" onClick={() => { onWishlistClick(); setMenuOpen(false); }}>Wishlist</button>
      </div>
      <div className="navbar-actions">
        <button className="icon-button wishlist-button" onClick={onWishlistClick} aria-label="Wishlist">
          <svg width="22" height="22" viewBox="0 0 24 24" fill={wishlistItems.length > 0 ? "#e63946" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          {wishlistItems.length > 0 && <span className="wishlist-badge">{wishlistItems.length}</span>}
        </button>
        <button className="icon-button cart-button-nav" onClick={onCartClick} aria-label="Cart">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
