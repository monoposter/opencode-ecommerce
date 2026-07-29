import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import products, { categories } from '../data/products';

const ProductList = ({ onViewDetail, searchQuery }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    let result = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <div className="product-list" id="products">
      <div className="product-list-header">
        <h2 className="section-title">
          {searchQuery ? `Results for "${searchQuery}"` : 'Featured Products'}
        </h2>
        <span className="results-count">{filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      {filteredProducts.length === 0 ? (
        <div className="no-results">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onViewDetail={onViewDetail} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
