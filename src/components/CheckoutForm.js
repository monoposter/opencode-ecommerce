import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const CheckoutForm = ({ onBack, onOrderComplete }) => {
  const { items, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', zip: '', country: 'United States'
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email is invalid';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.zip.trim()) newErrors.zip = 'ZIP code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    clearCart();
    setSubmitted(true);
    onOrderComplete();
  };

  if (items.length === 0 && !submitted) {
    return (
      <div className="checkout-empty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <h3>Your cart is empty</h3>
        <p>Please add items before checking out.</p>
        <button className="btn btn-primary" onClick={onBack}>Back to Shop</button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="checkout-success">
        <div className="success-icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2>Order Confirmed!</h2>
        <p className="success-name">Thank you, <strong>{form.name}</strong>!</p>
        <p>Your order has been placed successfully.</p>
        <p className="success-email">Confirmation sent to {form.email}</p>
        <div className="success-order-num">Order #SH-{Date.now().toString(36).toUpperCase()}</div>
        <button className="btn btn-primary btn-lg" onClick={onBack}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <button className="btn btn-outline back-btn" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Cart
      </button>
      <div className="checkout-layout">
        <form onSubmit={handleSubmit} className="checkout-form-fields">
          <h2>Shipping Details</h2>
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label>Address</label>
            <input name="address" value={form.address} onChange={handleChange} placeholder="123 Main Street, Apt 4B" />
            {errors.address && <span className="error">{errors.address}</span>}
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="New York" />
              {errors.city && <span className="error">{errors.city}</span>}
            </div>
            <div className="form-group">
              <label>ZIP Code</label>
              <input name="zip" value={form.zip} onChange={handleChange} placeholder="10001" />
              {errors.zip && <span className="error">{errors.zip}</span>}
            </div>
          </div>
          <div className="form-group">
            <label>Country</label>
            <input name="country" value={form.country} onChange={handleChange} />
          </div>
          <button type="submit" className="btn btn-primary btn-lg place-order-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Place Order - ${cartTotal.toFixed(2)}
          </button>
        </form>
        <div className="checkout-summary">
          <h2>Order Summary</h2>
          {items.map(item => (
            <div key={item.id} className="summary-item">
              <div className="summary-item-info">
                <img src={item.image} alt={item.name} className="summary-item-img" />
                <div>
                  <span className="summary-item-name">{item.name}</span>
                  <span className="summary-item-qty">Qty: {item.quantity}</span>
                </div>
              </div>
              <span className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-divider" />
          <div className="summary-line">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <span className="summary-free">Free</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-total">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
