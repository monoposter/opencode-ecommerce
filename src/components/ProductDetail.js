import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetail = ({ product, onBack }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={`star ${i <= Math.floor(product.rating) ? 'filled' : ''}`}>
        {i <= Math.floor(product.rating) ? '★' : '☆'}
      </span>
    );
  }

  return (
    <div className="product-detail">
      <button className="btn btn-outline back-btn" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Products
      </button>
      <div className="product-detail-content">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
          {product.badge && <span className={`product-badge badge-large ${product.badge === 'Sale' ? 'badge-sale' : product.badge === 'Best Seller' ? 'badge-popular' : 'badge-trending'}`}>{product.badge}</span>}
        </div>
        <div className="product-detail-info">
          <span className="product-category">{product.category}</span>
          <h1 className="product-detail-name">{product.name}</h1>
          <div className="product-rating detail-rating">
            {stars}
            <span className="rating-count">({product.rating}) - {product.reviews} reviews</span>
          </div>
          <div className="product-price-row">
            <p className="product-detail-price">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <>
                <p className="product-original-price">${product.originalPrice.toFixed(2)}</p>
                <span className="discount-badge">Save {discount}%</span>
              </>
            )}
          </div>
          <p className="product-detail-description">{product.description}</p>
          <div className="detail-actions">
            <div className="qty-selector">
              <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span className="qty-value">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button
              className={`btn btn-primary btn-lg add-btn ${added ? 'added' : ''}`}
              onClick={handleAdd}
            >
              {added ? 'Added! ✓' : 'Add to Cart'}
            </button>
            <button
              className={`btn btn-outline wishlist-toggle ${inWishlist ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={inWishlist ? "#e63946" : "none"} stroke={inWishlist ? "#e63946" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {inWishlist ? 'Saved' : 'Save'}
            </button>
          </div>
          <div className="product-features">
            <div className="feature">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
              Free Shipping
            </div>
            <div className="feature">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Secure Checkout
            </div>
            <div className="feature">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              30-Day Returns
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
