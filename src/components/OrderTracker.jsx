import React, { useState, useEffect } from 'react';

export default function OrderTracker({ isOpen, onClose, finalTotal }) {
  const [step, setStep] = useState(0); // 0: Confirmed, 1: Preparing, 2: Out for Delivery, 3: Delivered
  const [eta, setEta] = useState(30);

  // Set up timer to progress through steps for the demo
  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setEta(30);

      // Transition simulation timers
      const timer1 = setTimeout(() => {
        setStep(1);
        setEta(25);
      }, 4000); // at 4s: Preparing

      const timer2 = setTimeout(() => {
        setStep(2);
        setEta(15);
      }, 9000); // at 9s: Out for Delivery

      const timer3 = setTimeout(() => {
        setStep(3);
        setEta(0);
      }, 16000); // at 16s: Delivered

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const stepsList = [
    { label: 'Order Confirmed', desc: 'Kenmerk has accepted your order.', icon: '✅' },
    { label: 'Kitchen Preparing', desc: 'Chef is preparing your meal with care.', icon: '🍳' },
    { label: 'Out for Delivery', desc: 'Rider is speeding towards your location.', icon: '🛵' },
    { label: 'Delivered', desc: 'Order arrived. Savor your meal!', icon: '🎁' }
  ];

  return (
    <div className="order-tracker-overlay">
      <div className="tracker-backdrop" onClick={onClose} />
      <div className="tracker-dialog-panel">
        <div className="tracker-content">
          {/* Header */}
          <div className="tracker-header">
            <div>
              <h2>Order Tracking</h2>
              <p className="order-id-label">ID: ZI-{Math.floor(100000 + Math.random() * 900000)}</p>
            </div>
            <button 
              type="button" 
              className="close-tracker-btn"
              onClick={onClose}
              aria-label="Close tracking"
            >
              ✕
            </button>
          </div>

          {/* ETA Section */}
          <div className="eta-panel glass-card">
            {step < 3 ? (
              <>
                <div className="eta-info">
                  <span className="label">Estimated Delivery</span>
                  <span className="time-val">{eta} mins</span>
                </div>
                <div className="eta-animation-pulse" />
              </>
            ) : (
              <div className="delivered-banner">
                <span className="party-popper">🎉</span>
                <div>
                  <h3>Order Delivered!</h3>
                  <p>Your food has been delivered. Bon Appétit!</p>
                </div>
              </div>
            )}
          </div>

          {/* Rider Track Animation (Active in Step 2) */}
          <div className="rider-track-wrapper">
            <div className="track-road">
              <div 
                className={`rider-vehicle ${step === 2 ? 'speeding' : ''} ${step === 3 ? 'finished' : ''}`}
                style={{
                  left: step === 0 ? '5%' : step === 1 ? '30%' : step === 2 ? '65%' : '90%'
                }}
              >
                🛵
              </div>
              <div className="destination-flag">📍</div>
            </div>
          </div>

          {/* Steps Timeline */}
          <div className="timeline-steps" role="list">
            {stepsList.map((item, idx) => {
              const isCompleted = idx < step;
              const isActive = idx === step;
              const isPending = idx > step;

              let statusClass = 'pending';
              if (isCompleted) statusClass = 'completed';
              if (isActive) statusClass = 'active';

              return (
                <div key={item.label} className={`timeline-row ${statusClass}`} role="listitem">
                  <div className="timeline-badge">
                    {isCompleted ? '✓' : item.icon}
                  </div>
                  <div className="timeline-details">
                    <h3>{item.label}</h3>
                    <p>{item.desc}</p>
                  </div>
                  {idx < 3 && <div className="timeline-connector" />}
                </div>
              );
            })}
          </div>

          {/* Footer info */}
          <div className="tracker-footer">
            <div className="bill-summary-stub">
              <span>Paid via Demo Cashless</span>
              <strong>₹{finalTotal}</strong>
            </div>
            <button type="button" className="close-done-btn" onClick={onClose}>
              {step === 3 ? 'Awesome, Done' : 'Track in Background'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .order-tracker-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn var(--transition-fast) forwards;
        }

        .tracker-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(5, 5, 8, 0.8);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }

        .tracker-dialog-panel {
          position: relative;
          z-index: 510;
          max-width: 480px;
          width: 100%;
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .tracker-content {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-lg);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .tracker-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-block-end: 1.25rem;
        }

        .order-id-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-family: monospace;
          margin-top: 2px;
        }

        .close-tracker-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
        }

        .close-tracker-btn:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        /* ETA Panel */
        .eta-panel {
          padding: 1rem 1.25rem;
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.05) 0%, rgba(255, 190, 11, 0.02) 100%);
          border-color: rgba(255, 107, 53, 0.15);
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-block-end: 1.5rem;
        }

        .eta-info {
          display: flex;
          flex-direction: column;
        }

        .eta-info .label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .eta-info .time-val {
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--accent-light);
        }

        .eta-animation-pulse {
          width: 14px;
          height: 14px;
          background-color: var(--accent);
          border-radius: 50%;
          animation: pulse 1.5s infinite;
          box-shadow: 0 0 10px var(--accent);
        }

        .delivered-banner {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          text-align: left;
        }

        .party-popper {
          font-size: 2.2rem;
          animation: scaleUp 0.3s ease-in-out;
        }

        .delivered-banner h3 {
          font-size: 1.05rem;
          color: var(--color-veg);
        }

        .delivered-banner p {
          font-size: 0.8rem;
        }

        /* Rider Track */
        .rider-track-wrapper {
          padding-block: 1rem 2rem;
          position: relative;
        }

        .track-road {
          height: 4px;
          background: var(--border-color);
          border-radius: var(--border-radius-full);
          position: relative;
          inline-size: 100%;
        }

        .rider-vehicle {
          position: absolute;
          top: -24px;
          font-size: 1.6rem;
          transition: left 2.5s cubic-bezier(0.25, 0.8, 0.25, 1);
          transform-origin: center;
        }

        .rider-vehicle.speeding {
          animation: motorVibration 0.15s infinite;
        }

        @keyframes motorVibration {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }

        .destination-flag {
          position: absolute;
          right: 5%;
          top: -22px;
          font-size: 1.25rem;
        }

        /* Timeline steps */
        .timeline-steps {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-block-end: 1.5rem;
          position: relative;
        }

        .timeline-row {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          position: relative;
        }

        .timeline-badge {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.95rem;
          z-index: 2;
          background: var(--bg-tertiary);
          border: 2px solid var(--border-color);
          color: var(--text-muted);
          transition: var(--transition-smooth);
        }

        .timeline-connector {
          position: absolute;
          left: 15px;
          top: 32px;
          bottom: -24px;
          width: 2px;
          background: var(--border-color);
          z-index: 1;
        }

        .timeline-details {
          text-align: left;
        }

        .timeline-details h3 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .timeline-details p {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-block-start: 1px;
        }

        /* Statuses */
        .timeline-row.completed .timeline-badge {
          background: var(--color-veg);
          border-color: var(--color-veg);
          color: var(--bg-primary);
          font-weight: 800;
        }
        
        .timeline-row.completed .timeline-connector {
          background: var(--color-veg);
        }

        .timeline-row.completed .timeline-details h3 {
          color: var(--text-primary);
        }

        .timeline-row.active .timeline-badge {
          background: rgba(255, 107, 53, 0.1);
          border-color: var(--accent);
          color: var(--accent-light);
          box-shadow: 0 0 10px rgba(255, 107, 53, 0.2);
          animation: pulse 1.5s infinite;
        }

        .timeline-row.active .timeline-details h3 {
          color: var(--accent-light);
          font-weight: 750;
        }

        .timeline-row.active .timeline-details p {
          color: var(--text-secondary);
        }

        /* Footer */
        .tracker-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-block-start: 1.25rem;
          border-top: 1px solid var(--border-color);
        }

        .bill-summary-stub {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .bill-summary-stub span {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .bill-summary-stub strong {
          font-size: 1.15rem;
          color: var(--text-primary);
        }

        .close-done-btn {
          background: var(--border-color);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
          font-weight: 700;
          font-size: 0.8rem;
          padding: 0.6rem 1.2rem;
          border-radius: var(--border-radius-sm);
        }

        .close-done-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.15);
        }

        @media (max-width: 768px) {
          .order-tracker-overlay {
            padding-bottom: 90px; /* Ensure space for persistent mobile navbar */
          }
        }
      `}</style>
    </div>
  );
}
