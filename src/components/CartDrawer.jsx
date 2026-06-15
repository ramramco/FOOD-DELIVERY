import React, { useState } from 'react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onCheckout
}) {
  const [driverTip, setDriverTip] = useState(0);
  const [instructions, setInstructions] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, cartItem) => sum + (cartItem.item.price * cartItem.quantity), 0);
  
  // Tax calculation: GST 5%
  const gstCharges = Math.round(cartSubtotal * 0.05);
  
  // Delivery charges: Free over ₹300, otherwise ₹30
  const deliveryCharges = cartSubtotal > 300 || cartSubtotal === 0 ? 0 : 30;

  // Coupon reduction
  const discount = isCouponApplied ? Math.min(100, Math.round(cartSubtotal * 0.5)) : 0;
  
  // Grand Total
  const grandTotal = cartSubtotal + gstCharges + deliveryCharges + driverTip - discount;

  const applyPromo = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase().trim() === 'KENMERK50') {
      setIsCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Invalid promo code. Try "KENMERK50"');
      setIsCouponApplied(false);
    }
  };

  const handleCheckoutClick = () => {
    // Pass final details to trigger simulation
    onCheckout(grandTotal);
  };

  return (
    <div className="cart-drawer-overlay">
      {/* Backdrop click closer */}
      <div className="drawer-backdrop" onClick={onClose} />
      
      <div className="drawer-panel glass">
        {/* Drawer Header */}
        <div className="drawer-header">
          <div className="header-title-group">
            <h2>Your Basket</h2>
            <span className="count-badge">{totalItems} items</span>
          </div>
          <button 
            type="button" 
            className="close-drawer-btn"
            onClick={onClose}
            aria-label="Close basket"
          >
            ✕
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="drawer-body">
          {cart.length > 0 ? (
            <>
              {/* Cart Items List */}
              <div className="cart-items-section">
                {cart.map((cartItem) => {
                  const { item, quantity, customNotes } = cartItem;
                  return (
                    <div key={item.id} className="cart-item-row">
                      <div className="item-details">
                        <div className="item-name-row">
                          <span className={item.isVeg ? 'badge-veg' : 'badge-nonveg'} />
                          <span className="item-name">{item.name}</span>
                        </div>
                        {customNotes && <span className="item-notes">{customNotes}</span>}
                        <span className="item-unit-price">₹{item.price} each</span>
                      </div>
                      
                      <div className="item-actions">
                        <div className="quantity-editor small">
                          <button 
                            type="button" 
                            className="qty-btn"
                            onClick={() => onRemoveFromCart(item)}
                          >
                            —
                          </button>
                          <span className="qty-val">{quantity}</span>
                          <button 
                            type="button" 
                            className="qty-btn"
                            onClick={() => onAddToCart(item, customNotes)}
                          >
                            +
                          </button>
                        </div>
                        <span className="item-total-price">₹{item.price * quantity}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <hr className="drawer-divider" />

              {/* Delivery Instructions */}
              <div className="instructions-section">
                <h3>Delivery Instructions</h3>
                <div className="instructions-grid">
                  {[
                    { label: '🔕 Avoid ringing bell', val: 'Avoid ringing bell' },
                    { label: '🚪 Leave at door', val: 'Leave at door' },
                    { label: '📞 Call before delivery', val: 'Call before delivery' }
                  ].map((inst) => (
                    <button
                      key={inst.val}
                      type="button"
                      className={`inst-pill ${instructions.includes(inst.val) ? 'active' : ''}`}
                      onClick={() => {
                        if (instructions.includes(inst.val)) {
                          setInstructions(instructions.replace(inst.val, '').trim());
                        } else {
                          setInstructions(`${instructions} ${inst.val}`.trim());
                        }
                      }}
                    >
                      {inst.label}
                    </button>
                  ))}
                </div>
              </div>

              <hr className="drawer-divider" />

              {/* Driver Tip */}
              <div className="tip-section">
                <div className="tip-header">
                  <h3>Support Delivery Partner</h3>
                  <p>100% of this tip goes to your delivery executive.</p>
                </div>
                <div className="tip-options">
                  {[20, 30, 50].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`tip-btn ${driverTip === val ? 'active' : ''}`}
                      onClick={() => setDriverTip(driverTip === val ? 0 : val)}
                    >
                      ₹{val}
                    </button>
                  ))}
                </div>
              </div>

              <hr className="drawer-divider" />

              {/* Promo Code Input */}
              <div className="promo-section">
                <h3>Apply Coupon</h3>
                {isCouponApplied ? (
                  <div className="coupon-applied-badge">
                    <span className="icon">🎉</span>
                    <span className="text">Code <strong>KENMERK50</strong> Applied!</span>
                    <button 
                      type="button" 
                      className="remove-coupon"
                      onClick={() => setIsCouponApplied(false)}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={applyPromo} className="promo-form">
                    <input
                      type="text"
                      placeholder="Enter promo code (e.g. KENMERK50)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      aria-label="Promo code input"
                    />
                    <button type="submit">Apply</button>
                  </form>
                )}
                {couponError && <p className="coupon-error">{couponError}</p>}
              </div>

              <hr className="drawer-divider" />

              {/* Bill Details */}
              <div className="bill-details-section">
                <h3>Bill Details</h3>
                <div className="bill-row">
                  <span>Item Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                <div className="bill-row">
                  <span>GST & Restaurant Charges (5%)</span>
                  <span>₹{gstCharges}</span>
                </div>
                <div className="bill-row">
                  <span>Delivery Charges</span>
                  <span className={deliveryCharges === 0 ? 'free' : ''}>
                    {deliveryCharges === 0 ? 'FREE' : `₹${deliveryCharges}`}
                  </span>
                </div>
                {driverTip > 0 && (
                  <div className="bill-row">
                    <span>Driver Tip Support</span>
                    <span>₹{driverTip}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="bill-row discount">
                    <span>Promo Coupon Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="bill-row grand-total">
                  <span>To Pay</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-cart-container">
              <span className="empty-cart-icon">🛒</span>
              <h2>Your basket is empty</h2>
              <p>Add some delicious meals from our kitchen to start placing an order!</p>
              <button type="button" className="start-adding-btn" onClick={onClose}>
                Browse Dishes
              </button>
            </div>
          )}
        </div>

        {/* Drawer Sticky Footer Action */}
        {cart.length > 0 && (
          <div className="drawer-footer">
            <button 
              type="button" 
              className="place-order-btn"
              onClick={handleCheckoutClick}
            >
              <span>Place Order</span>
              <span className="final-price">₹{grandTotal}</span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cart-drawer-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          display: flex;
          justify-content: flex-end;
          animation: fadeIn var(--transition-fast) forwards;
        }

        .drawer-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(5, 5, 8, 0.7);
          backdrop-filter: blur(4px);
        }

        .drawer-panel {
          position: relative;
          inline-size: 430px;
          max-inline-size: 100%;
          block-size: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
          border-left: 1px solid var(--border-color);
          animation: slideInRight var(--transition-smooth) forwards;
          background: rgba(18, 18, 22, 0.95);
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .header-title-group {
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
        }

        .header-title-group h2 {
          font-size: 1.3rem;
        }

        .header-title-group .count-badge {
          font-size: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          padding: 0.2rem 0.5rem;
          border-radius: var(--border-radius-full);
          font-weight: 600;
        }

        .close-drawer-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          font-size: 0.8rem;
        }

        .close-drawer-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--accent);
        }

        /* Body Scroll Area */
        .drawer-body {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem;
          scrollbar-gutter: stable;
        }

        .drawer-divider {
          border: 0;
          height: 1px;
          background: var(--border-color);
          margin-block: 1.25rem;
        }

        /* Cart item rows */
        .cart-items-section {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .cart-item-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .item-details {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .item-name-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .item-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .item-notes {
          font-size: 0.75rem;
          color: var(--accent-light);
          margin-top: 2px;
          font-weight: 550;
        }

        .item-unit-price {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 1px;
        }

        .item-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .quantity-editor.small {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          box-shadow: none;
        }

        .quantity-editor.small .qty-btn {
          color: var(--text-primary);
          padding: 0.3rem 0.6rem;
          font-size: 0.8rem;
        }

        .quantity-editor.small .qty-val {
          font-size: 0.8rem;
        }

        .item-total-price {
          font-weight: 700;
          font-size: 0.9rem;
          min-inline-size: 50px;
          text-align: right;
        }

        /* Instructions */
        .instructions-section h3,
        .tip-section h3,
        .promo-section h3,
        .bill-details-section h3 {
          font-size: 0.95rem;
          font-weight: 700;
          margin-block-end: 0.75rem;
        }

        .instructions-grid {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .inst-pill {
          text-align: left;
          font-size: 0.8rem;
          padding: 0.5rem 0.8rem;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.01);
          color: var(--text-secondary);
        }

        .inst-pill:hover {
          border-color: rgba(255, 255, 255, 0.1);
        }

        .inst-pill.active {
          border-color: var(--accent);
          background: rgba(255, 107, 53, 0.05);
          color: var(--accent-light);
          font-weight: 600;
        }

        /* Tips section */
        .tip-header p {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-block-end: 0.6rem;
        }

        .tip-options {
          display: flex;
          gap: 0.6rem;
        }

        .tip-btn {
          flex: 1;
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.01);
          padding: 0.5rem;
          border-radius: var(--border-radius-sm);
        }

        .tip-btn:hover {
          border-color: rgba(255, 255, 255, 0.1);
        }

        .tip-btn.active {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-color: transparent;
          box-shadow: var(--shadow-glow);
        }

        /* Promo coupon */
        .promo-form {
          display: flex;
          gap: 0.5rem;
        }

        .promo-form input {
          flex: 1;
          font-size: 0.85rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.5rem 0.8rem;
          border-radius: var(--border-radius-sm);
        }

        .promo-form input:focus {
          border-color: var(--accent);
        }

        .promo-form button {
          background: rgba(255, 107, 53, 0.1);
          border: 1px solid var(--accent);
          color: var(--accent-light);
          padding: 0.5rem 1.2rem;
          border-radius: var(--border-radius-sm);
          font-weight: 700;
          font-size: 0.8rem;
        }

        .promo-form button:hover {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-color: transparent;
        }

        .coupon-applied-badge {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(34, 197, 94, 0.08);
          border: 1px solid rgba(34, 197, 94, 0.25);
          padding: 0.5rem 0.8rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.85rem;
        }

        .coupon-applied-badge .text {
          color: var(--color-veg);
        }

        .remove-coupon {
          font-size: 0.75rem;
          color: var(--color-nonveg);
          font-weight: 700;
        }

        .coupon-error {
          font-size: 0.75rem;
          color: var(--color-nonveg);
          margin-top: 5px;
        }

        /* Bill detail rows */
        .bill-details-section {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .bill-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .bill-row .free {
          color: var(--color-veg);
          font-weight: 700;
        }

        .bill-row.discount {
          color: var(--color-veg);
        }

        .bill-row.grand-total {
          margin-block-start: 0.5rem;
          padding-block-start: 0.8rem;
          border-top: 1px dashed var(--border-color);
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        /* Sticky Footer */
        .drawer-footer {
          padding: 1.2rem 1.5rem;
          border-top: 1px solid var(--border-color);
          background: var(--bg-secondary);
        }

        .place-order-btn {
          inline-size: 100%;
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 800;
          font-size: 1.05rem;
          padding: 0.9rem 1.5rem;
          border-radius: var(--border-radius-md);
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: var(--shadow-glow);
        }

        .place-order-btn:hover {
          background: var(--accent-gradient-hover);
          transform: translateY(-1px);
        }

        .place-order-btn .final-price {
          background: rgba(0, 0, 0, 0.15);
          padding: 0.2rem 0.6rem;
          border-radius: var(--border-radius-sm);
        }

        /* Empty Cart State */
        .empty-cart-container {
          text-align: center;
          padding-block: 4rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .empty-cart-icon {
          font-size: 4rem;
          margin-block-end: 1.5rem;
        }

        .empty-cart-container h2 {
          font-size: 1.3rem;
          margin-block-end: 0.5rem;
        }

        .empty-cart-container p {
          font-size: 0.85rem;
          max-inline-size: 260px;
          margin-block-end: 1.5rem;
          line-height: 1.5;
        }

        .start-adding-btn {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 700;
          font-size: 0.85rem;
          padding: 0.6rem 1.4rem;
          border-radius: var(--border-radius-full);
          box-shadow: var(--shadow-glow);
        }

        .start-adding-btn:hover {
          background: var(--accent-gradient-hover);
        }

        @media (max-width: 768px) {
          .drawer-panel {
            padding-bottom: 75px;
          }
        }
      `}</style>
    </div>
  );
}
