import React from 'react';

const HeroSection = ({ searchQuery, onSearchChange }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Discover Your <span className="hero-highlight">Style</span></h1>
        <p className="hero-subtitle">Shop the latest trends with unbeatable prices and fast delivery.</p>
        <div className="hero-search">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="hero-search-input"
          />
          {searchQuery && (
            <button className="hero-search-clear" onClick={() => onSearchChange('')}>
              &times;
            </button>
          )}
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">12K+</span>
            <span className="hero-stat-label">Products</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">50K+</span>
            <span className="hero-stat-label">Customers</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">4.8★</span>
            <span className="hero-stat-label">Avg Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
