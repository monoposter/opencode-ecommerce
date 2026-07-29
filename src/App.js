import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import CheckoutForm from './components/CheckoutForm';
import WishlistPage from './components/WishlistPage';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleViewDetail = (product) => {
    setSelectedProduct(product);
    setShowCheckout(false);
    setShowWishlist(false);
  };

  const handleBack = () => {
    setSelectedProduct(null);
    setShowCheckout(false);
    setShowWishlist(false);
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setShowCheckout(true);
    setSelectedProduct(null);
    setShowWishlist(false);
  };

  const handleHome = () => {
    setSelectedProduct(null);
    setShowCheckout(false);
    setShowWishlist(false);
    setSearchQuery('');
  };

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="app">
          <Navbar
            onCartClick={() => setCartOpen(true)}
            onWishlistClick={() => { setShowWishlist(true); setSelectedProduct(null); setShowCheckout(false); }}
            onHomeClick={handleHome}
          />
          <main className="main-content">
            {showCheckout ? (
              <CheckoutForm onBack={() => setShowCheckout(false)} onOrderComplete={handleHome} />
            ) : showWishlist ? (
              <WishlistPage onViewDetail={handleViewDetail} onBack={handleHome} />
            ) : selectedProduct ? (
              <ProductDetail product={selectedProduct} onBack={handleBack} />
            ) : (
              <>
                <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} />
                <ProductList onViewDetail={handleViewDetail} searchQuery={searchQuery} />
              </>
            )}
          </main>
          <Footer />
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            onCheckout={handleCheckout}
          />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
