import React from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={`star ${i <= Math.floor(rating) ? 'filled' : i - 0.5 <= rating ? 'half' : ''}`}>
        {i <= Math.floor(rating) ? '★' : i - 0.5 <= rating ? '★' : '☆'}
      </span>
    );
  }
  return <div className="product-rating">{stars} <span className="rating-count">({rating})</span></div>;
};

const ProductCard = ({ product, onViewDetail }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div className="product-card">
      <div className="product-card-image" onClick={() => onViewDetail(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className={`product-badge ${product.badge === 'Sale' ? 'badge-sale' : product.badge === 'Best Seller' ? 'badge-popular' : 'badge-trending'}`}>{product.badge}</span>}
        {discount > 0 && <span className="product-discount">-{discount}%</span>}
        <button
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={inWishlist ? "#e63946" : "none"} stroke={inWishlist ? "#e63946" : "white"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name" onClick={() => onViewDetail(product)}>{product.name}</h3>
        <StarRating rating={product.rating} />
        <div className="product-price-row">
          <p className="product-price">${product.price.toFixed(2)}</p>
          {product.originalPrice && <p className="product-original-price">${product.originalPrice.toFixed(2)}</p>}
        </div>
        <div className="product-card-actions">
          <button className="btn btn-primary add-to-cart-btn" onClick={() => addToCart(product)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Add to Cart
          </button>
          <button className="btn btn-outline details-btn" onClick={() => onViewDetail(product)}>
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
