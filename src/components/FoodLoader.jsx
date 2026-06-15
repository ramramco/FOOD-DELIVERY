import React, { useState, useEffect } from 'react';

const LOADING_STEPS = [
  "Warming up the tandoor... 🔥",
  "Chopping fresh ingredients... 🔪",
  "Simmering the signature gravy... 🍲",
  "Tossing the basmati rice... 🌾",
  "Garnishing with aromatic herbs... 🌿",
  "Plating with perfection... ✨",
  "Ready to serve! 🛵"
];

export default function FoodLoader({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Cycle loading messages
  useEffect(() => {
    const messageInterval = setInterval(() => {
      setStepIndex((prev) => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
    }, 320);

    return () => clearInterval(messageInterval);
  }, []);

  // Animate progress bar over 2.2 seconds
  useEffect(() => {
    const duration = 2200; // 2.2s loading
    const intervalTime = 20;
    const increment = (100 / (duration / intervalTime));

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsFadingOut(true);
          // Trigger completion after fade out transition (400ms)
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, intervalTime);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className={`food-loader-overlay ${isFadingOut ? 'fade-out' : ''}`}>
      <div className="loader-card">
        {/* Orbit Animation */}
        <div className="plate-spinner-container">
          <div className="central-dish">🌶️</div>
          <div className="orbiting-food-item item-1">🍛</div>
          <div className="orbiting-food-item item-2">🫓</div>
          <div className="orbiting-food-item item-3">🥤</div>
          <div className="orbiting-food-item item-4">🍰</div>
          <div className="orbiting-food-item item-5">🥟</div>
          <div className="spinning-plate-ring"></div>
        </div>

        {/* Brand Text */}
        <div className="loader-brand">
          <span>Ken</span>merk
        </div>

        {/* Dynamic Status Text */}
        <p className="loader-status-text">
          {LOADING_STEPS[stepIndex]}
        </p>

        {/* Scooter Progress Tracker */}
        <div className="scooter-progress-container">
          <div className="scooter-track">
            <div 
              className="scooter-rider" 
              style={{ left: `calc(${progress}% - 24px)` }}
            >
              🛵
            </div>
            <div 
              className="scooter-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="progress-percentage">{Math.round(progress)}%</span>
        </div>
      </div>

      <style>{`
        .food-loader-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background-color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          opacity: 1;
          transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .food-loader-overlay.fade-out {
          opacity: 0;
          pointer-events: none;
        }

        .loader-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 420px;
          width: 100%;
          text-align: center;
        }

        /* Plate Orbit Spinner */
        .plate-spinner-container {
          position: relative;
          width: 180px;
          height: 180px;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .central-dish {
          font-size: 3.5rem;
          z-index: 5;
          animation: floatPulse 2s ease-in-out infinite;
        }

        .spinning-plate-ring {
          position: absolute;
          width: 130px;
          height: 130px;
          border: 2px dashed rgba(255, 107, 53, 0.2);
          border-radius: 50%;
          animation: spin 8s linear infinite;
        }

        .orbiting-food-item {
          position: absolute;
          font-size: 1.8rem;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 4;
        }

        /* Set orbit animation around central point */
        .item-1 { animation: orbit1 6s linear infinite; }
        .item-2 { animation: orbit2 6s linear infinite; }
        .item-3 { animation: orbit3 6s linear infinite; }
        .item-4 { animation: orbit4 6s linear infinite; }
        .item-5 { animation: orbit5 6s linear infinite; }

        @keyframes orbit1 {
          0% { transform: rotate(0deg) translate(80px) rotate(0deg); }
          100% { transform: rotate(360deg) translate(80px) rotate(-360deg); }
        }
        @keyframes orbit2 {
          0% { transform: rotate(72deg) translate(80px) rotate(-72deg); }
          100% { transform: rotate(432deg) translate(80px) rotate(-432deg); }
        }
        @keyframes orbit3 {
          0% { transform: rotate(144deg) translate(80px) rotate(-144deg); }
          100% { transform: rotate(504deg) translate(80px) rotate(-504deg); }
        }
        @keyframes orbit4 {
          0% { transform: rotate(216deg) translate(80px) rotate(-216deg); }
          100% { transform: rotate(576deg) translate(80px) rotate(-576deg); }
        }
        @keyframes orbit5 {
          0% { transform: rotate(288deg) translate(80px) rotate(-288deg); }
          100% { transform: rotate(648deg) translate(80px) rotate(-648deg); }
        }

        @keyframes floatPulse {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.1) translateY(-6px); }
        }

        /* Brand styling */
        .loader-brand {
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -0.04em;
          color: #f3f4f6;
          margin-bottom: 0.5rem;
        }

        .loader-brand span {
          background: linear-gradient(135deg, #ff6b35 0%, #ffbe0b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Status texts */
        .loader-status-text {
          font-size: 1.05rem;
          font-weight: 550;
          color: #9ca3af;
          height: 28px;
          margin-bottom: 2rem;
          transition: all 0.2s ease-in-out;
        }

        /* Scooter Progress Bar */
        .scooter-progress-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .scooter-track {
          position: relative;
          width: 280px;
          height: 6px;
          background: #1a1a22;
          border-radius: 9999px;
          border: 1px solid #272730;
        }

        .scooter-rider {
          position: absolute;
          top: -24px;
          font-size: 1.6rem;
          line-height: 1;
          transition: left 0.05s linear;
          transform: scaleX(-1); /* Facing forward */
        }

        .scooter-fill {
          height: 100%;
          background: linear-gradient(135deg, #ff6b35 0%, #ffbe0b 100%);
          border-radius: 9999px;
          transition: width 0.05s linear;
        }

        .progress-percentage {
          font-size: 0.8rem;
          color: #6b7280;
          font-weight: 600;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
