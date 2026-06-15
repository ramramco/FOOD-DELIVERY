import React, { useState, useEffect } from 'react';

export default function FoodDetailModal({ item, onClose, onAddToCart }) {
  const [selectedCustomization, setSelectedCustomization] = useState('');

  // Reset customization state when item changes
  useEffect(() => {
    if (item) {
      if (item.customization) {
        setSelectedCustomization(item.customization.options[0]);
      } else {
        setSelectedCustomization('');
      }
    }
  }, [item]);

  if (!item) return null;

  const handleAddClick = () => {
    // Pass selection details
    const customNotes = selectedCustomization ? `${item.customization.title}: ${selectedCustomization}` : '';
    onAddToCart(item, customNotes);
    onClose();
  };

  return (
    <div className="food-detail-overlay">
      <div className="detail-backdrop" onClick={onClose} />
      <div className="detail-dialog-panel">
        <div className="dialog-content">
          {/* Close Button overlay */}
          <button 
            type="button" 
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close details"
          >
            ✕
          </button>

          {/* Big Food Image */}
          <div className="modal-hero">
            <img src={item.image} alt={item.name} className="modal-image" />
            <div className="modal-prep-time">
              ⏱️ Prep: {item.prepTime}
            </div>
          </div>

          {/* Modal Info */}
          <div className="modal-body">
            {/* Header Info */}
            <div className="modal-header-row">
              <span className={`diet-badge ${item.isVeg ? 'veg' : 'non-veg'}`}>
                <span className={item.isVeg ? 'badge-veg' : 'badge-nonveg'} />
                <span className="diet-label">{item.isVeg ? 'VEGETARIAN' : 'NON-VEGETARIAN'}</span>
              </span>

              <div className="modal-rating">
                ⭐ {item.rating} <span className="reviews">({item.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 id="modal-item-title" className="modal-title">{item.name}</h2>
            <p className="modal-desc">{item.description}</p>

            <hr className="modal-divider" />

            {/* Customization Options */}
            {item.customization && (
              <fieldset className="customization-section">
                <legend className="section-title">{item.customization.title}</legend>
                <p className="section-subtitle">Select one option</p>
                
                <div className="custom-options-list">
                  {item.customization.options.map((option) => (
                    <label key={option} className="custom-label">
                      <input
                        type="radio"
                        name="customization-choice"
                        value={option}
                        checked={selectedCustomization === option}
                        onChange={() => setSelectedCustomization(option)}
                        className="custom-radio-input"
                      />
                      <span className="custom-radio-design"></span>
                      <span className="custom-option-text">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {/* Add Actions */}
            <div className="modal-footer">
              <div className="modal-price">
                <span className="label">Total Price</span>
                <span className="value">₹{item.price}</span>
              </div>
              
              <button 
                type="button" 
                className="modal-add-btn"
                onClick={handleAddClick}
              >
                Add to Basket — ₹{item.price}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .food-detail-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn var(--transition-fast) forwards;
        }

        .detail-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(5, 5, 8, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .detail-dialog-panel {
          position: relative;
          z-index: 510;
          max-width: 550px;
          width: 100%;
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .dialog-content {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .modal-close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          z-index: 10;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
        }

        .modal-close-btn:hover {
          background: rgba(0, 0, 0, 0.7);
          transform: scale(1.05);
        }

        .modal-hero {
          position: relative;
          inline-size: 100%;
          aspect-ratio: 16 / 9;
          background: #181820;
        }

        .modal-image {
          inline-size: 100%;
          block-size: 100%;
          object-fit: cover;
        }

        .modal-prep-time {
          position: absolute;
          bottom: 15px;
          left: 15px;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          padding: 0.4rem 0.8rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.75rem;
          font-weight: 650;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .modal-body {
          padding: 1.5rem;
          max-height: 70vh;
          overflow-y: auto;
        }

        .modal-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-block-end: 0.75rem;
        }

        .modal-rating {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--star-color);
        }

        .modal-rating .reviews {
          color: var(--text-muted);
          font-size: 0.75rem;
          font-weight: 400;
        }

        .modal-title {
          font-size: 1.6rem;
          margin-block-end: 0.5rem;
          color: var(--text-primary);
        }

        .modal-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .modal-divider {
          border: 0;
          height: 1px;
          background: var(--border-color);
          margin-block: 1.25rem;
        }

        /* Customizations */
        .customization-section {
          border: none;
          margin-block-end: 1.5rem;
        }

        .section-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-block-end: 0.15rem;
        }

        .section-subtitle {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-block-end: 0.8rem;
        }

        .custom-options-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .custom-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          font-size: 0.9rem;
          color: var(--text-secondary);
          padding: 0.6rem 0.8rem;
          border-radius: var(--border-radius-sm);
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border-color);
          transition: var(--transition-fast);
        }

        .custom-label:hover {
          background: rgba(255, 255, 255, 0.03);
          border-color: rgba(255, 107, 53, 0.2);
        }

        .custom-radio-input {
          position: absolute;
          opacity: 0;
          width: 0;
          height: 0;
        }

        .custom-radio-design {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid var(--text-muted);
          display: inline-block;
          position: relative;
          flex-shrink: 0;
        }

        .custom-radio-input:checked + .custom-radio-design {
          border-color: var(--accent);
        }

        .custom-radio-input:checked + .custom-radio-design::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-gradient);
        }

        .custom-radio-input:checked ~ .custom-option-text {
          color: var(--text-primary);
          font-weight: 600;
        }

        /* Modal Footer */
        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-block-start: 1rem;
          padding-block-start: 1rem;
          border-top: 1px solid var(--border-color);
        }

        .modal-price {
          display: flex;
          flex-direction: column;
        }

        .modal-price .label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .modal-price .value {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .modal-add-btn {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 750;
          font-size: 0.95rem;
          padding: 0.75rem 1.6rem;
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-glow);
        }

        .modal-add-btn:hover {
          background: var(--accent-gradient-hover);
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .food-detail-overlay {
            padding-bottom: 90px; /* Ensure space for persistent mobile navbar */
          }
        }
      `}</style>
    </div>
  );
}
