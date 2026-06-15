import React, { useState, useEffect } from 'react';
import { citiesList } from '../data/menuData';

export default function Header({
  cart,
  setIsCartOpen,
  setIsProfileOpen,
  selectedLocation,
  setSelectedLocation
}) {
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track page scroll to toggle glass opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, cartItem) => sum + (cartItem.item.price * cartItem.quantity), 0);

  return (
    <header className={`header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-group">
          <div className="logo-icon">🌶️</div>
          <div className="logo-text">
            <span>Ken</span>merk
          </div>
        </div>

        {/* Location Picker */}
        <div className="location-container">
          <button 
            type="button" 
            className="location-trigger"
            onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
            aria-expanded={isLocationDropdownOpen}
            aria-haspopup="listbox"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="location-text">{selectedLocation}</span>
            <svg className={`chevron-icon ${isLocationDropdownOpen ? 'rotate' : ''}`} xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {isLocationDropdownOpen && (
            <>
              <div className="dropdown-overlay" onClick={() => setIsLocationDropdownOpen(false)} />
              <ul className="location-dropdown glass-card" role="listbox">
                <li className="dropdown-header">Select Delivery Location</li>
                {citiesList.map((city) => (
                  <li key={city} role="option" aria-selected={selectedLocation === city}>
                    <button
                      type="button"
                      className={`dropdown-item ${selectedLocation === city ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedLocation(city);
                        setIsLocationDropdownOpen(false);
                      }}
                    >
                      {city}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Cart Drawer Trigger & Profile trigger */}
        <div className="nav-actions">
          <button 
            type="button" 
            className={`cart-trigger-btn ${totalItems > 0 ? 'has-items' : ''}`}
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open Cart, contains ${totalItems} items`}
          >
            <div className="cart-icon-container">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </div>
            {totalItems > 0 && (
              <span className="cart-cost-preview">
                ₹{cartSubtotal}
              </span>
            )}
          </button>

          <button
            type="button"
            className="profile-trigger-btn"
            onClick={() => setIsProfileOpen(true)}
            aria-label="Open Profile"
          >
            <div className="avatar-small">AR</div>
          </button>
        </div>
      </div>

      {/* Styled header styles (added to app styling scope) */}
      <style>{`
        .header-wrapper {
          position: sticky;
          top: 0;
          z-index: 100;
          inline-size: 100%;
          background: rgba(10, 10, 12, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          transition: var(--transition-smooth);
        }
        
        .header-wrapper.scrolled {
          background: rgba(18, 18, 22, 0.9);
          border-bottom: 1px solid var(--border-color);
          box-shadow: var(--shadow-sm);
        }

        .header-container {
          max-inline-size: 1200px;
          margin-inline: auto;
          padding-inline: 1.5rem;
          padding-block: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .logo-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          user-select: none;
        }

        .logo-icon {
          font-size: 1.8rem;
          line-height: 1;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.03em;
        }

        .logo-text span {
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Location Picker */
        .location-container {
          position: relative;
          margin-inline-end: auto;
          margin-inline-start: 1rem;
        }

        .location-trigger {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-full);
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .location-trigger:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 107, 53, 0.4);
        }

        .location-trigger svg {
          color: var(--accent);
          flex-shrink: 0;
        }

        .location-trigger .chevron-icon {
          color: var(--text-muted);
          transition: transform var(--transition-fast);
        }

        .chevron-icon.rotate {
          transform: rotate(180deg);
        }

        .location-text {
          max-inline-size: 150px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .dropdown-overlay {
          position: fixed;
          inset: 0;
          z-index: 150;
        }

        .location-dropdown {
          position: absolute;
          top: 100%;
          margin-top: 0.5rem;
          left: 0;
          z-index: 200;
          inline-size: 240px;
          list-style: none;
          padding: 0.5rem;
          animation: scaleUp var(--transition-fast);
        }

        .dropdown-header {
          padding: 0.5rem 0.75rem 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }

        .dropdown-item {
          inline-size: 100%;
          text-align: start;
          padding: 0.6rem 0.75rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .dropdown-item:hover {
          background: rgba(255, 107, 53, 0.08);
          color: var(--accent-light);
        }

        .dropdown-item.active {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 600;
        }

        /* Cart Trigger */
        .cart-trigger-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-full);
          padding: 0.5rem 1.2rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .cart-trigger-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 107, 53, 0.4);
        }

        .cart-trigger-btn.has-items {
          background: var(--accent-gradient);
          border-color: transparent;
          color: var(--bg-primary);
          box-shadow: var(--shadow-glow);
          animation: scaleUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .cart-icon-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-badge {
          position: absolute;
          top: -6px;
          right: -8px;
          background: #ffffff;
          color: var(--accent);
          font-size: 0.7rem;
          font-weight: 800;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
        }

        .cart-trigger-btn.has-items .cart-badge {
          background: var(--bg-primary);
          color: #ffffff;
        }

        .cart-cost-preview {
          padding-left: 0.5rem;
          border-left: 1px solid rgba(255, 255, 255, 0.15);
        }

        .cart-trigger-btn.has-items .cart-cost-preview {
          border-left-color: rgba(0, 0, 0, 0.15);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }

        .profile-trigger-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-full);
          padding: 0.2rem;
          width: 40px;
          height: 40px;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .profile-trigger-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 107, 53, 0.4);
        }

        .avatar-small {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-size: 0.8rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
          .header-container {
            padding-block: 0.75rem;
          }

          .location-text {
            max-inline-size: 110px;
          }

          .profile-trigger-btn {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
