import React from 'react';
import FoodCard from './FoodCard';
import { menuItems } from '../data/menuData';

export default function FoodGrid({
  cart,
  onAddToCart,
  onRemoveFromCart,
  activeCategory,
  activeSubcategory,
  searchQuery,
  vegOnly,
  setVegOnly,
  highRatingOnly,
  setHighRatingOnly,
  sortBy,
  setSortBy,
  onSelectFoodItem
}) {
  
  // Filter and Sort Logic
  const filteredItems = menuItems.filter((item) => {
    // 1. Category Filter
    if (activeCategory !== 'all' && item.category !== activeCategory) {
      return false;
    }
    
    // 2. Subcategory Filter
    if (activeSubcategory && item.subcategory !== activeSubcategory) {
      return false;
    }
    
    // 3. Search Query Filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      const matchName = item.name.toLowerCase().includes(query);
      const matchDesc = item.description.toLowerCase().includes(query);
      const matchSub = item.subcategory?.toLowerCase().includes(query);
      if (!matchName && !matchDesc && !matchSub) {
        return false;
      }
    }
    
    // 4. Veg Only Filter
    if (vegOnly && !item.isVeg) {
      return false;
    }

    // 5. High Rating Filter (4.8+)
    if (highRatingOnly && item.rating < 4.8) {
      return false;
    }
    
    return true;
  });

  // Sorting
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    if (sortBy === 'rating-desc') {
      return b.rating - a.rating;
    }
    return 0; // Relevance / default
  });

  const resetFilters = () => {
    setVegOnly(false);
    setHighRatingOnly(false);
    setSortBy('relevance');
  };

  return (
    <section className="food-grid-section" id="menu-grid-section" aria-label="Menu Items">
      {/* Filtering Header / Toolbelt */}
      <div className="grid-toolbelt glass-card">
        <div className="filter-pills-group">
          {/* Veg Only Toggle */}
          <button 
            type="button" 
            className={`filter-pill-toggle veg-toggle ${vegOnly ? 'active' : ''}`}
            onClick={() => setVegOnly(!vegOnly)}
            aria-pressed={vegOnly}
          >
            <span className="badge-veg" />
            Veg Only
          </button>

          {/* High Rating Toggle */}
          <button 
            type="button" 
            className={`filter-pill-toggle ${highRatingOnly ? 'active' : ''}`}
            onClick={() => setHighRatingOnly(!highRatingOnly)}
            aria-pressed={highRatingOnly}
          >
            ⭐ 4.8+ Top Rated
          </button>
        </div>

        {/* Sorting Dropdown */}
        <div className="sort-wrapper">
          <label htmlFor="grid-sort-select" className="sort-label">Sort by</label>
          <div className="select-container">
            <select
              id="grid-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>
            <svg className="select-chevron" xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Grid Display */}
      {sortedItems.length > 0 ? (
        <div className="cards-grid" id="food-grid-display">
          {sortedItems.map((item) => {
            const cartItem = cart.find((ci) => ci.item.id === item.id);
            return (
              <FoodCard
                key={item.id}
                item={item}
                cartItem={cartItem}
                onAddToCart={onAddToCart}
                onRemoveFromCart={onRemoveFromCart}
                onSelect={onSelectFoodItem}
              />
            );
          })}
        </div>
      ) : (
        <div className="no-results glass-card">
          <div className="no-results-icon">🌶️🔍</div>
          <h2>No matching dishes found</h2>
          <p>We couldn't find anything matching your filters or search terms. Try clearing them to explore again!</p>
          <button type="button" className="reset-filters-btn" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      )}

      <style>{`
        .food-grid-section {
          inline-size: 100%;
        }

        /* Toolbelt */
        .grid-toolbelt {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          margin-block-end: 2rem;
          background: rgba(18, 18, 22, 0.5);
          border-radius: var(--border-radius-md);
        }

        .filter-pills-group {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .filter-pill-toggle {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .filter-pill-toggle:hover {
          color: var(--text-primary);
          border-color: rgba(255, 255, 255, 0.15);
        }

        .filter-pill-toggle.active {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--text-primary);
          color: var(--text-primary);
        }

        .veg-toggle.active {
          background: var(--color-veg-bg);
          border-color: var(--color-veg);
          color: var(--color-veg);
        }

        .veg-toggle .badge-veg {
          width: 12px;
          height: 12px;
          border-width: 1.5px;
          padding: 1px;
        }

        .veg-toggle .badge-veg::before {
          width: 6px;
          height: 6px;
        }

        /* Sorting */
        .sort-wrapper {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .sort-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 550;
        }

        .select-container {
          position: relative;
          display: flex;
          align-items: center;
        }

        .sort-select {
          appearance: none;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.5rem 2.2rem 0.5rem 1rem;
          border-radius: var(--border-radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          font-family: inherit;
        }

        .sort-select:hover {
          color: var(--text-primary);
          border-color: rgba(255, 255, 255, 0.15);
        }

        .sort-select:focus {
          outline: none;
          border-color: var(--accent);
        }

        .select-chevron {
          position: absolute;
          right: 12px;
          color: var(--text-muted);
          pointer-events: none;
        }

        /* Responsive Grid */
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 1.5rem;
        }

        /* No Results Container */
        .no-results {
          text-align: center;
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(18, 18, 22, 0.4);
        }

        .no-results-icon {
          font-size: 3rem;
          margin-block-end: 1rem;
        }

        .no-results h2 {
          font-size: 1.5rem;
          margin-block-end: 0.5rem;
        }

        .no-results p {
          font-size: 0.9rem;
          max-inline-size: 400px;
          margin-block-end: 1.5rem;
        }

        .reset-filters-btn {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 700;
          font-size: 0.85rem;
          padding: 0.6rem 1.4rem;
          border-radius: var(--border-radius-full);
          box-shadow: var(--shadow-glow);
        }

        .reset-filters-btn:hover {
          background: var(--accent-gradient-hover);
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .grid-toolbelt {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
          }

          .filter-pills-group {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            width: 100%;
          }

          .filter-pill-toggle {
            flex: 1 1 auto;
            justify-content: center;
            padding: 0.5rem 0.8rem;
            font-size: 0.75rem;
          }

          .sort-wrapper {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            gap: 0.8rem;
            border-top: 1px solid var(--border-color);
            padding-top: 0.75rem;
          }

          .sort-label {
            font-size: 0.8rem;
            color: var(--text-secondary);
            flex-shrink: 0;
          }

          .select-container {
            flex-grow: 1;
            max-width: 220px;
          }

          .sort-select {
            width: 100%;
            text-align: left;
            padding: 0.5rem 2.2rem 0.5rem 1rem;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}
