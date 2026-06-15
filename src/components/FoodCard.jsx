import React from 'react';

export default function FoodCard({ item, cartItem, onAddToCart, onRemoveFromCart, onSelect }) {
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAddClick = (e) => {
    e.stopPropagation(); // Prevent opening the detail modal
    onAddToCart(item);
  };

  const handleRemoveClick = (e) => {
    e.stopPropagation(); // Prevent opening the detail modal
    onRemoveFromCart(item);
  };

  return (
    <article 
      className="food-card glass-card"
      onClick={() => onSelect(item)}
      tabIndex="0"
      role="button"
      aria-label={`${item.name}, ${item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}. Price ₹${item.price}. Rating ${item.rating} stars.`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
    >
      {/* Food Image & Time Tag */}
      <div className="card-media-wrapper">
        <img 
          src={item.image} 
          alt={item.name}
          width="300"
          height="200"
          loading="lazy"
          className="card-image"
        />
        <div className="prep-time-tag">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {item.prepTime}
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body">
        {/* Rating and Diet Badge */}
        <div className="body-header">
          <span 
            className={`diet-badge ${item.isVeg ? 'veg' : 'non-veg'}`}
            title={item.isVeg ? 'Veg' : 'Non-Veg'}
          >
            <span className={item.isVeg ? 'badge-veg' : 'badge-nonveg'} />
            <span className="diet-label">{item.isVeg ? 'VEG' : 'NON-VEG'}</span>
          </span>
          
          <div className="rating-pill" aria-label={`Rating: ${item.rating} stars out of 5`}>
            <span className="star-icon">★</span>
            <span className="rating-val">{item.rating}</span>
            <span className="rating-count">({item.reviewsCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="card-title">{item.name}</h3>

        {/* Truncated Description */}
        <p className="card-desc">
          {item.description}
        </p>

        {/* Footer Actions */}
        <div className="card-footer">
          <div className="price-tag">
            <span className="currency">₹</span>
            <span className="value">{item.price}</span>
          </div>

          <div className="action-control">
            {quantity === 0 ? (
              <button 
                type="button" 
                className="add-to-cart-btn"
                onClick={handleAddClick}
                aria-label={`Add ${item.name} to cart`}
              >
                ADD
                <span className="plus-sign">+</span>
              </button>
            ) : (
              <div className="quantity-editor" onClick={(e) => e.stopPropagation()}>
                <button 
                  type="button" 
                  className="qty-btn dec-btn"
                  onClick={handleRemoveClick}
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  —
                </button>
                <span className="qty-val" aria-live="polite">{quantity}</span>
                <button 
                  type="button" 
                  className="qty-btn inc-btn"
                  onClick={handleAddClick}
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .food-card {
          cursor: pointer;
          display: flex;
          flex-direction: column;
          block-size: 100%;
          overflow: hidden;
          background: var(--bg-secondary);
        }

        .card-media-wrapper {
          position: relative;
          inline-size: 100%;
          aspect-ratio: 16 / 10;
          background: #181820;
          overflow: hidden;
        }

        .card-image {
          inline-size: 100%;
          block-size: 100%;
          object-fit: cover;
          transition: transform var(--transition-smooth);
        }

        .food-card:hover .card-image {
          transform: scale(1.06);
        }

        .prep-time-tag {
          position: absolute;
          bottom: 10px;
          right: 10px;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(10, 10, 12, 0.85);
          backdrop-filter: blur(4px);
          padding: 0.3rem 0.6rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-primary);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .card-body {
          display: flex;
          flex-direction: column;
          padding: 1rem;
          flex: 1;
        }

        .body-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-block-end: 0.6rem;
        }

        .diet-badge {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .diet-label {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .diet-badge.veg .diet-label {
          color: var(--color-veg);
        }

        .diet-badge.non-veg .diet-label {
          color: var(--color-nonveg);
        }

        .rating-pill {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(245, 158, 11, 0.1);
          padding: 0.2rem 0.5rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
        }

        .star-icon {
          color: var(--star-color);
        }

        .rating-val {
          color: var(--text-primary);
        }

        .rating-count {
          color: var(--text-muted);
          font-size: 0.7rem;
          font-weight: 400;
        }

        .card-title {
          font-size: 1.1rem;
          margin-block-end: 0.5rem;
          color: var(--text-primary);
          font-weight: 700;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .card-desc {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-block-end: 1rem;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          line-clamp: 2;
          overflow: hidden;
          flex-grow: 1;
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-block-start: auto;
          padding-block-start: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
        }

        .price-tag {
          font-weight: 700;
          color: var(--text-primary);
          font-size: 1.25rem;
          display: flex;
          align-items: baseline;
        }

        .price-tag .currency {
          font-size: 0.95rem;
          color: var(--accent);
          margin-right: 2px;
        }

        /* Cart Add Button & Controls */
        .add-to-cart-btn {
          background: rgba(255, 107, 53, 0.08);
          border: 1px solid rgba(255, 107, 53, 0.3);
          color: var(--accent-light);
          font-weight: 700;
          font-size: 0.8rem;
          padding: 0.45rem 1.4rem;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .add-to-cart-btn:hover {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-color: transparent;
          box-shadow: var(--shadow-glow);
          transform: translateY(-1px);
        }

        .add-to-cart-btn .plus-sign {
          font-size: 0.9rem;
        }

        .quantity-editor {
          display: flex;
          align-items: center;
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          font-weight: 700;
          font-size: 0.85rem;
          box-shadow: var(--shadow-glow);
          animation: scaleUp 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.15);
        }

        .qty-btn {
          padding: 0.45rem 0.8rem;
          font-weight: 800;
          font-size: 0.9rem;
          color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .qty-btn:hover {
          background: rgba(0, 0, 0, 0.08);
        }

        .qty-val {
          padding-inline: 0.4rem;
          min-inline-size: 16px;
          text-align: center;
          font-size: 0.85rem;
          user-select: none;
        }
      `}</style>
    </article>
  );
}
