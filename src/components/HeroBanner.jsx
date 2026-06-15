import React from 'react';

export default function HeroBanner() {
  const handleExploreClick = () => {
    const gridElement = document.getElementById('menu-grid-section');
    if (gridElement) {
      gridElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-banner glass-card" aria-label="Special Offers Banner">
      <div className="hero-content">
        <div className="promo-badge">
          <span className="badge-tag">FESTIVE TREAT</span>
          <span className="badge-details">Use Code: <strong>KENMERK50</strong> for 50% OFF</span>
        </div>
        <h1 className="hero-title">
          Authentic Flavors, <br />
          Delivered <span>Hot & Fresh</span>
        </h1>
        <p className="hero-description">
          Savor the ultimate Indian dining experience. From slow-cooked Hyderabadi Dum Biryanis to velvety Butter Chicken and crispy street chaats — fresh ingredients cooked by master chefs.
        </p>
        
        <div className="hero-features">
          <div className="feature-item">
            <div className="feature-icon">🚴</div>
            <div>
              <h3>Superfast Delivery</h3>
              <p>Hot food in 30 mins</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🌱</div>
            <div>
              <h3>100% Hygiene</h3>
              <p>Cooked with safety measures</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">👩‍🍳</div>
            <div>
              <h3>Expert Chefs</h3>
              <p>Traditional secret recipes</p>
            </div>
          </div>
        </div>

        <button type="button" className="hero-cta" onClick={handleExploreClick}>
          Explore Menu
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 13l-7 7-7-7m14-6l-7 7-7-7" />
          </svg>
        </button>
      </div>

      <div className="hero-graphics">
        {/* Floating food elements overlayed on deep amber glow */}
        <div className="glow-orb" />
        <div className="food-illustration">
          <div className="dish-floating main-dish">🍲</div>
          <div className="dish-floating sub-dish-1">🫓</div>
          <div className="dish-floating sub-dish-2">🥤</div>
          <div className="dish-floating sub-dish-3">🍰</div>
        </div>
      </div>

      <style>{`
        .hero-banner {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
          padding: 3rem;
          margin-block-end: 2.5rem;
          overflow: hidden;
          position: relative;
          background: linear-gradient(135deg, #16161e 0%, #101014 100%);
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          z-index: 2;
        }

        .promo-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(255, 107, 53, 0.08);
          border: 1px solid rgba(255, 107, 53, 0.25);
          padding: 0.4rem 0.8rem;
          border-radius: var(--border-radius-full);
          font-size: 0.8rem;
          margin-block-end: 1.5rem;
        }

        .badge-tag {
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: var(--border-radius-full);
          font-size: 0.7rem;
        }

        .badge-details {
          color: var(--text-primary);
        }

        .hero-title {
          font-size: clamp(2rem, 4vw, 3.2rem);
          line-height: 1.15;
          margin-block-end: 1rem;
        }

        .hero-title span {
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-inline-size: 600px;
          margin-block-end: 2rem;
          line-height: 1.6;
        }

        .hero-features {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
          margin-block-end: 2rem;
          inline-size: 100%;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1 1 180px;
        }

        .feature-icon {
          font-size: 1.8rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          width: 48px;
          height: 48px;
          border-radius: var(--border-radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .feature-item h3 {
          font-size: 0.85rem;
          margin-block-end: 0.1rem;
        }

        .feature-item p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .hero-cta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 700;
          font-size: 1rem;
          padding: 0.8rem 1.8rem;
          border-radius: var(--border-radius-full);
          box-shadow: var(--shadow-glow);
        }

        .hero-cta:hover {
          background: var(--accent-gradient-hover);
          transform: translateY(-2px);
          box-shadow: 0 0 25px rgba(255, 107, 53, 0.4);
        }

        .hero-cta svg {
          animation: pulse 1.5s infinite;
        }

        /* Graphics Column */
        .hero-graphics {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1;
        }

        .glow-orb {
          position: absolute;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 107, 53, 0.25) 0%, rgba(255, 190, 11, 0) 70%);
          filter: blur(20px);
        }

        .food-illustration {
          position: relative;
          width: 280px;
          height: 280px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dish-floating {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: var(--shadow-lg);
          user-select: none;
          transition: transform 1s ease-in-out;
        }

        .main-dish {
          width: 140px;
          height: 140px;
          font-size: 5rem;
          animation: floatMain 6s ease-in-out infinite;
        }

        .sub-dish-1 {
          width: 60px;
          height: 60px;
          font-size: 2rem;
          top: 10px;
          left: 10px;
          animation: floatSub1 5s ease-in-out infinite;
        }

        .sub-dish-2 {
          width: 55px;
          height: 55px;
          font-size: 1.8rem;
          bottom: 20px;
          right: 15px;
          animation: floatSub2 7s ease-in-out infinite;
        }

        .sub-dish-3 {
          width: 50px;
          height: 50px;
          font-size: 1.6rem;
          top: 30px;
          right: 20px;
          animation: floatSub3 5.5s ease-in-out infinite;
        }

        @keyframes floatMain {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }

        @keyframes floatSub1 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(5px, -8px) rotate(-15deg); }
        }

        @keyframes floatSub2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-6px, 6px) rotate(10deg); }
        }

        @keyframes floatSub3 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(8px, 4px) rotate(20deg); }
        }

        @media (max-width: 900px) {
          .hero-banner {
            grid-template-columns: 1fr;
            padding: 2rem;
          }

          .hero-graphics {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
