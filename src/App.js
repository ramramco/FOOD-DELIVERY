import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FoodLoader from './components/FoodLoader';
import CategoryNav from './components/CategoryNav';
import FoodGrid from './components/FoodGrid';
import FoodDetailModal from './components/FoodDetailModal';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';
import MobileNavbar from './components/MobileNavbar';
import ProfileModal from './components/ProfileModal';

function App() {
  // --- STATE ---
  const [theme, setTheme] = useState(() => localStorage.getItem('app-theme') || 'orange');
  const [primaryMode, setPrimaryMode] = useState(() => localStorage.getItem('app-primary-mode') || 'black');
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  // Synchronize document element CSS theme class
  useEffect(() => {
    const classes = Array.from(document.documentElement.classList);
    classes.forEach((c) => {
      if (c.startsWith('theme-')) {
        document.documentElement.classList.remove(c);
      }
    });
    document.documentElement.classList.add(`theme-${theme}`);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  // Synchronize document element CSS primary mode class
  useEffect(() => {
    const classes = Array.from(document.documentElement.classList);
    classes.forEach((c) => {
      if (c.startsWith('mode-')) {
        document.documentElement.classList.remove(c);
      }
    });
    document.documentElement.classList.add(`mode-${primaryMode}`);
    localStorage.setItem('app-primary-mode', primaryMode);
  }, [primaryMode]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('Indiranagar, Bengaluru');
  
  // Grid Filters
  const [vegOnly, setVegOnly] = useState(false);
  const [highRatingOnly, setHighRatingOnly] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  // Overlay Triggers
  const [selectedFoodItem, setSelectedFoodItem] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showOrderTracker, setShowOrderTracker] = useState(false);
  const [activeOrderTotal, setActiveOrderTotal] = useState(0);

  // --- CART MUTATIONS ---
  const handleAddToCart = (item, customNotes = '') => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (ci) => ci.item.id === item.id && ci.customNotes === customNotes
      );
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prevCart, { item, quantity: 1, customNotes }];
    });
  };

  const handleRemoveFromCart = (item) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex === -1) return prevCart;
      
      const newCart = [...prevCart];
      if (newCart[existingIndex].quantity > 1) {
        newCart[existingIndex].quantity -= 1;
      } else {
        newCart.splice(existingIndex, 1);
      }
      return newCart;
    });
  };

  // --- CHECKOUT ---
  const handleCheckout = (grandTotal) => {
    setActiveOrderTotal(grandTotal);
    setIsCartOpen(false);
    setShowOrderTracker(true);
    setCart([]); // Clear cart after placing order
  };

  return (
    <div className="app-container">
      {loading && <FoodLoader onComplete={() => setLoading(false)} />}
      
      {/* Navigation Header */}
      <Header
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        setIsProfileOpen={setIsProfileOpen}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      {/* Main Area */}
      <main className="main-content">
        {/* Standalone Main Search bar */}
        <div className="main-search-container">
          <search className="main-search-bar">
            <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              placeholder="Search for biryanis, curries, dosas, street foods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search food items"
            />
            {searchQuery && (
              <button 
                type="button" 
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </search>
        </div>

        {/* Categories Tabs & Subcategories filters */}
        <CategoryNav
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeSubcategory={activeSubcategory}
          setActiveSubcategory={setActiveSubcategory}
        />



        {/* Dynamic Food Items Grid */}
        <FoodGrid
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          activeCategory={activeCategory}
          activeSubcategory={activeSubcategory}
          searchQuery={searchQuery}
          vegOnly={vegOnly}
          setVegOnly={setVegOnly}
          highRatingOnly={highRatingOnly}
          setHighRatingOnly={setHighRatingOnly}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onSelectFoodItem={setSelectedFoodItem}
        />
      </main>

      {/* Modals & Sliders */}
      <FoodDetailModal
        item={selectedFoodItem}
        onClose={() => setSelectedFoodItem(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <OrderTracker
        isOpen={showOrderTracker}
        onClose={() => setShowOrderTracker(false)}
        finalTotal={activeOrderTotal}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        selectedLocation={selectedLocation}
        theme={theme}
        setTheme={setTheme}
        primaryMode={primaryMode}
        setPrimaryMode={setPrimaryMode}
      />

      {/* Mobile navigation tab bar */}
      <MobileNavbar
        cart={cart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        isProfileOpen={isProfileOpen}
        setIsProfileOpen={setIsProfileOpen}
        setSelectedFoodItem={setSelectedFoodItem}
        setShowOrderTracker={setShowOrderTracker}
        setSearchQuery={setSearchQuery}
        setActiveCategory={setActiveCategory}
        setActiveSubcategory={setActiveSubcategory}
      />

      {/* Sticky footer note for premium demo layout */}
      <footer className="footer-credits">
        <p>© 2026 Kenmerk. Created for demonstration purposes. All rights reserved.</p>
      </footer>

      <style>{`
        .footer-credits {
          text-align: center;
          padding-block: 2.5rem;
          border-top: 1px solid var(--border-color);
          background: rgba(18, 18, 22, 0.5);
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Adjust bottom padding on mobile to prevent navbar from blocking content */
        @media (max-width: 768px) {
          .main-content {
            padding-block-end: 7rem;
          }
          .footer-credits {
            padding-block-end: 6rem;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
