import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistPage = ({ onViewDetail, onBack }) => {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        <h3>Your wishlist is empty</h3>
        <p>Save your favorite items here!</p>
        <button className="btn btn-primary btn-lg" onClick={onBack}>Browse Products</button>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h2>My Wishlist ({wishlistItems.length})</h2>
        <button className="btn btn-outline" onClick={onBack}>Continue Shopping</button>
      </div>
      <div className="wishlist-grid">
        {wishlistItems.map(item => (
          <div key={item.id} className="wishlist-card">
            <div className="wishlist-card-image" onClick={() => onViewDetail(item)}>
              <img src={item.image} alt={item.name} />
            </div>
            <div className="wishlist-card-body">
              <h4 onClick={() => onViewDetail(item)}>{item.name}</h4>
              <p className="wishlist-price">${item.price.toFixed(2)}</p>
              <div className="wishlist-actions">
                <button className="btn btn-primary" onClick={() => { addToCart(item); }}>
                  Add to Cart
                </button>
                <button className="btn btn-outline remove-wishlist" onClick={() => toggleWishlist(item)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
