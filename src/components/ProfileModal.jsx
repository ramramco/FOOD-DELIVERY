import React from 'react';

export default function ProfileModal({ isOpen, onClose, selectedLocation, theme, setTheme, primaryMode, setPrimaryMode }) {
  if (!isOpen) return null;

  return (
    <div className="profile-modal-overlay">
      <div className="profile-backdrop" onClick={onClose} />
      <div className="profile-dialog-panel">
        <div className="profile-content">
          <button 
            type="button" 
            className="profile-close-btn"
            onClick={onClose}
            aria-label="Close profile"
          >
            ✕
          </button>

          {/* Profile Card Header */}
          <div className="profile-hero">
            <div className="avatar-circle">AR</div>
            <div className="profile-user-info">
              <h2 id="profile-modal-title">Athul Ram</h2>
              <p className="user-phone">+91 98765 43210</p>
              <span className="membership-badge">🥇 KENMERK GOLD MEMBER</span>
            </div>
          </div>

          {/* Details section */}
          <div className="profile-body">
            <div className="info-group">
            <h3>Saved Address</h3>
            <div className="address-card glass-card">
              <span className="address-icon">🏠 Home</span>
              <p>{selectedLocation}</p>
            </div>
          </div>

          <div className="info-group" style={{ marginTop: '1.25rem' }}>
            <h3>Customize App Color</h3>
            <div className="theme-selector-group glass-card">
              {[
                { name: 'orange', color: '#ff6b35', label: 'Spicy Orange' },
                { name: 'rose', color: '#ef4444', label: 'Rose Red' },
                { name: 'emerald', color: '#10b981', label: 'Mint Green' },
                { name: 'indigo', color: '#6366f1', label: 'Indigo Blue' },
                { name: 'purple', color: '#a855f7', label: 'Royal Purple' }
              ].map((t) => (
                <button
                  key={t.name}
                  type="button"
                  className={`theme-dot-btn ${theme === t.name ? 'active' : ''}`}
                  onClick={() => setTheme(t.name)}
                  title={t.label}
                  aria-label={`Select ${t.label} theme`}
                >
                  <span className="color-preview-dot" style={{ backgroundColor: t.color }} />
                  <span className="color-label">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="info-group" style={{ marginTop: '1.25rem' }}>
            <h3>App Background Mode</h3>
            <div className="mode-selector-group glass-card">
              {[
                { name: 'black', label: '⚫ Black (Dark)', color: '#0a0a0c', textColor: '#f3f4f6' },
                { name: 'white', label: '⚪ White (Light)', color: '#ffffff', textColor: '#121216' }
              ].map((m) => (
                <button
                  key={m.name}
                  type="button"
                  className={`mode-pill-btn ${primaryMode === m.name ? 'active' : ''}`}
                  onClick={() => setPrimaryMode(m.name)}
                  style={{
                    '--mode-bg': m.color,
                    '--mode-text': m.textColor
                  }}
                  aria-label={`Select ${m.label}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <hr className="profile-divider" />

            <div className="info-group">
              <h3>Past Orders</h3>
              <div className="past-orders-list">
                <div className="past-order-item glass-card">
                  <div className="order-item-header">
                    <span className="order-date">Yesterday, 8:45 PM</span>
                    <span className="order-status-badge completed">Delivered</span>
                  </div>
                  <p className="order-items-summary">1x Classic Masala Dosa, 1x Mango Lassi</p>
                  <div className="order-item-footer">
                    <span className="order-total">Total Paid: <strong>₹199</strong></span>
                    <button type="button" className="reorder-btn">Reorder</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn var(--transition-fast) forwards;
        }

        .profile-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(5, 5, 8, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .profile-dialog-panel {
          position: relative;
          z-index: 510;
          max-width: 450px;
          width: 100%;
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          animation: scaleUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .profile-content {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .profile-close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          z-index: 10;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
        }

        .profile-close-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .profile-hero {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.15) 0%, rgba(255, 190, 11, 0.05) 100%);
          padding: 2.5rem 1.5rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.25rem;
          border-bottom: 1px solid var(--border-color);
        }

        .avatar-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-size: 1.4rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-glow);
        }

        .profile-user-info h2 {
          font-size: 1.4rem;
          color: var(--text-primary);
        }

        .user-phone {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-block-start: 1px;
        }

        .membership-badge {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 800;
          background: rgba(255, 190, 11, 0.15);
          color: #ffca3a;
          padding: 0.2rem 0.5rem;
          border-radius: var(--border-radius-sm);
          margin-block-start: 0.5rem;
          letter-spacing: 0.05em;
        }

        .profile-body {
          padding: 1.5rem;
        }

        .info-group h3 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-block-end: 0.75rem;
        }

        .address-card {
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.01);
          text-align: left;
        }

        .address-card .address-icon {
          display: block;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent-light);
          margin-block-end: 0.25rem;
        }

        .address-card p {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .profile-divider {
          border: 0;
          height: 1px;
          background: var(--border-color);
          margin-block: 1.25rem;
        }

        /* Past orders */
        .past-order-item {
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.01);
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          text-align: left;
        }

        .order-item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .order-date {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .order-status-badge {
          font-size: 0.65rem;
          font-weight: 700;
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
        }

        .order-status-badge.completed {
          background: var(--color-veg-bg);
          color: var(--color-veg);
        }

        .order-items-summary {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .order-item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-block-start: 0.25rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .reorder-btn {
          background: rgba(255, 107, 53, 0.1);
          border: 1px solid rgba(255, 107, 53, 0.3);
          color: var(--accent-light);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.3rem 0.8rem;
          border-radius: var(--border-radius-sm);
        }

        .reorder-btn:hover {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-color: transparent;
        }

        /* Theme selector styles */
        .theme-selector-group {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          padding: 0.8rem;
          background: rgba(255, 255, 255, 0.01);
          justify-content: flex-start;
          align-items: center;
        }

        .theme-dot-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.7rem;
          border-radius: var(--border-radius-full);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }

        .theme-dot-btn:hover {
          color: var(--text-primary);
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-1px);
        }

        .theme-dot-btn.active {
          border-color: var(--accent);
          background: rgba(255, 255, 255, 0.06);
          color: var(--text-primary);
          box-shadow: 0 0 10px rgba(255, 107, 53, 0.15);
        }

        .color-preview-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          display: inline-block;
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        }

        /* Mode selector styles */
        .mode-selector-group {
          display: flex;
          gap: 0.8rem;
          padding: 0.8rem;
          background: rgba(255, 255, 255, 0.01);
        }

        .mode-pill-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.6rem;
          border-radius: var(--border-radius-md);
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }

        .mode-pill-btn:hover {
          border-color: rgba(255, 255, 255, 0.15);
          color: var(--text-primary);
        }

        .mode-pill-btn.active {
          background: var(--mode-bg);
          color: var(--mode-text);
          border-color: var(--accent);
          box-shadow: var(--shadow-sm);
        }

        :root.mode-white .mode-pill-btn.active {
          border-color: var(--accent);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        @media (max-width: 768px) {
          .profile-modal-overlay {
            padding-bottom: 90px; /* Ensure space for persistent mobile navbar */
          }
        }
      `}</style>
    </div>
  );
}
