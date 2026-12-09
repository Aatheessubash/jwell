import React from 'react';

export default function LuxuryPreloader({ progress, isLoaded }) {
  if (isLoaded) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAF7F2',
        transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.8s',
        opacity: isLoaded ? 0 : 1,
        pointerEvents: isLoaded ? 'none' : 'all',
      }}
    >
      {/* Emblem */}
      <div style={{ position: 'relative', marginBottom: '28px', textAlign: 'center' }}>
        <svg
          width="56"
          height="56"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon
            points="32,4 58,24 48,58 16,58 6,24"
            stroke="#C5A059"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
          <polygon
            points="32,10 50,26 42,52 22,52 14,26"
            stroke="#DFBF77"
            strokeWidth="1"
          />
          <path
            d="M32 16L34 28L46 30L34 32L32 44L30 32L18 30L30 28Z"
            fill="#C5A059"
          />
        </svg>
      </div>

      {/* Brand Title */}
      <h2
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '20px',
          letterSpacing: '0.35em',
          color: '#1A1918',
          textTransform: 'uppercase',
          marginBottom: '6px',
          fontWeight: 600,
        }}
      >
        LUSTUM NURES
      </h2>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic',
          fontSize: '15px',
          letterSpacing: '0.06em',
          color: '#7A756D',
          marginBottom: '32px',
        }}
      >
        Haute Joaillerie & High Brilliance
      </p>

      {/* Minimal Progress Bar */}
      <div
        style={{
          width: '220px',
          height: '2px',
          backgroundColor: 'rgba(197, 160, 89, 0.2)',
          position: 'relative',
          borderRadius: '2px',
          overflow: 'hidden',
          marginBottom: '14px',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #C5A059, #DFBF77, #F5E2B3)',
            transition: 'width 0.15s ease-out',
          }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '220px',
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '10px',
          letterSpacing: '0.18em',
          color: '#A6823B',
          textTransform: 'uppercase',
        }}
      >
        <span>Loading Frames</span>
        <span>{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
