import React from 'react';

export default function MobileNavbar({
  cart,
  isCartOpen,
  setIsCartOpen,
  isProfileOpen,
  setIsProfileOpen,
  setSelectedFoodItem,
  setShowOrderTracker,
  setSearchQuery,
  setActiveCategory,
  setActiveSubcategory
}) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const closeAllOverlays = () => {
    setIsCartOpen(false);
    setIsProfileOpen(false);
    if (setSelectedFoodItem) setSelectedFoodItem(null);
    if (setShowOrderTracker) setShowOrderTracker(false);
  };

  const handleHomeClick = () => {
    closeAllOverlays();
    setActiveCategory('all');
    setActiveSubcategory(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchClick = () => {
    closeAllOverlays();
    // Scroll to the search block and focus the input element
    const searchInput = document.querySelector('.main-search-bar input');
    if (searchInput) {
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Delay focusing slightly to allow smooth scroll to finish
      setTimeout(() => searchInput.focus(), 300);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBasketClick = () => {
    closeAllOverlays();
    setIsCartOpen(true);
  };

  const handleProfileClick = () => {
    closeAllOverlays();
    setIsProfileOpen(true);
  };

  const isActiveHome = !isCartOpen && !isProfileOpen;
  const isActiveCart = isCartOpen;
  const isActiveProfile = isProfileOpen;

  return (
    <nav className="mobile-nav-bar glass" aria-label="Mobile Navigation">
      {/* Home Tab */}
      <button 
        type="button" 
        className={`mobile-nav-item ${isActiveHome ? 'active' : ''}`} 
        onClick={handleHomeClick}
        aria-label="Go to Home"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span>Home</span>
      </button>

      {/* Search Tab */}
      <button 
        type="button" 
        className="mobile-nav-item" 
        onClick={handleSearchClick}
        aria-label="Search items"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span>Search</span>
      </button>

      {/* Cart Tab with Badge */}
      <button 
        type="button" 
        className={`mobile-nav-item mobile-cart-item ${isActiveCart ? 'active' : ''}`} 
        onClick={handleBasketClick}
        aria-label={`Open Basket, ${totalItems} items`}
      >
        <div className="icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {totalItems > 0 && <span className="mobile-badge-count">{totalItems}</span>}
        </div>
        <span>Basket</span>
      </button>

      {/* Profile Tab */}
      <button 
        type="button" 
        className={`mobile-nav-item ${isActiveProfile ? 'active' : ''}`} 
        onClick={handleProfileClick}
        aria-label="View user profile"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span>Profile</span>
      </button>

      <style>{`
        .mobile-nav-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 600; /* Sit on top of all modal and drawer overlays */
          display: none; /* Hide on desktop */
          justify-content: space-around;
          align-items: center;
          padding-block: 0.6rem 0.8rem;
          border-top: 1px solid var(--border-color);
          background: rgba(18, 18, 22, 0.95);
          backdrop-filter: blur(16px) saturate(120%);
          -webkit-backdrop-filter: blur(16px) saturate(120%);
          box-shadow: 0 -4px 25px rgba(0, 0, 0, 0.5);
        }

        .mobile-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-secondary);
          font-size: 0.7rem;
          font-weight: 600;
          flex: 1;
        }

        .mobile-nav-item:hover, .mobile-nav-item:focus {
          color: var(--accent-light);
        }

        .mobile-nav-item.active {
          color: var(--accent);
        }

        .mobile-nav-item svg {
          color: inherit;
          transition: transform var(--transition-fast);
        }

        .mobile-nav-item.active svg {
          transform: scale(1.1);
        }

        .mobile-nav-item:active svg {
          transform: scale(0.9);
        }

        .icon-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-badge-count {
          position: absolute;
          top: -5px;
          right: -8px;
          background: var(--accent);
          color: #ffffff;
          font-size: 0.6rem;
          font-weight: 800;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 768px) {
          .mobile-nav-bar {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}
