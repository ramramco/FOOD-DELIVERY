import React, { useRef } from 'react';
import { categories } from '../data/menuData';

export default function CategoryNav({
  activeCategory,
  setActiveCategory,
  activeSubcategory,
  setActiveSubcategory
}) {
  const categoryScrollRef = useRef(null);

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    setActiveSubcategory(null); // Reset subcategory filter when main changes
    
    // Smooth scroll menu grid into viewport if clicked from categories
    const target = document.getElementById('menu-grid-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectedCategoryObj = categories.find(c => c.id === activeCategory);
  const subcategories = selectedCategoryObj?.subcategories || [];

  return (
    <div className="category-nav-section" id="categories-navigation">
      <h2 className="nav-title">What are you craving?</h2>
      
      {/* Main Categories Slider */}
      <div className="categories-slider-container">
        <div className="categories-slider" ref={categoryScrollRef} role="tablist">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="food-grid-display"
                className={`category-pill ${isActive ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat.id)}
              >
                <span className="category-icon" aria-hidden="true">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subcategories (Dynamic Tags) */}
      {subcategories.length > 0 && (
        <div className="subcategories-container" aria-label="Sub-categories">
          <button
            type="button"
            className={`subcategory-tag ${activeSubcategory === null ? 'active' : ''}`}
            onClick={() => setActiveSubcategory(null)}
          >
            All {selectedCategoryObj.name}
          </button>
          {subcategories.map((sub) => {
            const isSubActive = activeSubcategory === sub;
            return (
              <button
                key={sub}
                type="button"
                className={`subcategory-tag ${isSubActive ? 'active' : ''}`}
                onClick={() => setActiveSubcategory(sub)}
              >
                {sub}
              </button>
            );
          })}
        </div>
      )}

      <style>{`
        .category-nav-section {
          margin-block-end: 2rem;
        }

        .nav-title {
          font-size: 1.4rem;
          margin-block-end: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        /* Categories Slider */
        .categories-slider-container {
          position: relative;
          margin-inline: -1.5rem;
          padding-inline: 1.5rem;
          overflow: hidden;
        }

        .categories-slider {
          display: flex;
          gap: 1rem;
          overflow-x: auto;
          padding-block: 0.5rem 1rem;
          scrollbar-width: none; /* Firefox */
        }

        .categories-slider::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }

        .category-pill {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-shrink: 0;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 0.8rem 1.4rem;
          border-radius: var(--border-radius-md);
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-secondary);
          box-shadow: var(--shadow-sm);
        }

        .category-pill:hover {
          color: var(--text-primary);
          border-color: rgba(255, 107, 53, 0.3);
          background: var(--bg-tertiary);
          transform: translateY(-2px);
        }

        .category-pill.active {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-color: transparent;
          box-shadow: var(--shadow-glow);
          transform: scale(1.03);
        }

        .category-icon {
          font-size: 1.3rem;
          line-height: 1;
        }

        /* Subcategories Navigation */
        .subcategories-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-block-start: 1rem;
          animation: fadeIn 0.25s ease-out;
        }

        .subcategory-tag {
          font-size: 0.8rem;
          font-weight: 550;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.4rem 1rem;
          border-radius: var(--border-radius-full);
        }

        .subcategory-tag:hover {
          color: var(--text-primary);
          border-color: rgba(255, 107, 53, 0.25);
          background: rgba(255, 255, 255, 0.05);
        }

        .subcategory-tag.active {
          background: rgba(255, 107, 53, 0.1);
          border-color: var(--accent);
          color: var(--accent-light);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
