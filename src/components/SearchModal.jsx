import React, { useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, onSelectTerm }) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const suggestions = [
    'Solitaire Rings',
    '3.5 Carat Diamond',
    'Platinum Necklace',
    '18K Gold Earrings',
    'Haute Joaillerie Atelier',
    'Kimberley Certified'
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 350,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '12vh',
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(26, 25, 24, 0.65)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: '90%',
          maxWidth: '680px',
          backgroundColor: '#FAF7F2',
          borderRadius: '16px',
          padding: '36px 40px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          border: '1px solid rgba(197, 160, 89, 0.3)',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: '13px', letterSpacing: '0.2em', color: '#A6823B', textTransform: 'uppercase' }}>
            LUSTUM NURES CATALOGUE SEARCH
          </span>
          <button
            onClick={onClose}
            aria-label="Close Search"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#55514B' }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            borderBottom: '2px solid #C5A059',
            paddingBottom: '12px',
            marginBottom: '24px',
          }}
        >
          <Search size={22} color="#C5A059" />
          <input
            type="text"
            placeholder="Search rings, necklaces, diamonds..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '26px',
              color: '#1A1918',
            }}
          />
        </div>

        <div>
          <span style={{ fontSize: '10px', fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.15em', textTransform: 'uppercase', color: '#7A756D', display: 'block', marginBottom: '12px' }}>
            Popular Searches
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {suggestions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (onSelectTerm) onSelectTerm(item);
                  onClose();
                }}
                style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(197, 160, 89, 0.25)',
                  fontSize: '11px',
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#2D2B28',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>{item}</span>
                <ArrowRight size={10} color="#C5A059" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
