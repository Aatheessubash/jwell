import React from 'react';
import { X, Shield, Award } from 'lucide-react';

export default function QuickViewModal({ product, isOpen, onClose, onAddToBag }) {
  if (!isOpen || !product) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(26, 25, 24, 0.6)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '840px',
          maxHeight: '90vh',
          backgroundColor: '#FAF7F2',
          borderRadius: '16px',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: window.innerWidth <= 768 ? '1fr' : '1fr 1fr',
          zIndex: 10,
          boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
          border: '1px solid rgba(197, 160, 89, 0.3)',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            border: '1px solid rgba(197, 160, 89, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 20,
            color: '#1A1918',
          }}
        >
          <X size={18} />
        </button>

        <div style={{ position: 'relative', height: '100%', minHeight: '340px', backgroundColor: '#EFE8DE' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        <div style={{ padding: '36px 32px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#A6823B',
              fontWeight: 600,
              marginBottom: '6px',
            }}
          >
            {product.tag}
          </span>

          <h3
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '32px',
              color: '#1A1918',
              lineHeight: 1.15,
              marginBottom: '8px',
            }}
          >
            {product.title}
          </h3>

          <div
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '24px',
              color: '#C5A059',
              fontWeight: 600,
              marginBottom: '16px',
            }}
          >
            {product.price}
          </div>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '16px',
              color: '#55514B',
              lineHeight: 1.5,
              marginBottom: '24px',
            }}
          >
            {product.description}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              padding: '16px',
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              border: '1px solid rgba(197, 160, 89, 0.2)',
              marginBottom: '24px',
            }}
          >
            <div>
              <span style={{ fontSize: '10px', color: '#8A847C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Total Weight</span>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#1A1918', fontFamily: "'Montserrat', sans-serif" }}>{product.carats}</p>
            </div>
            <div>
              <span style={{ fontSize: '10px', color: '#8A847C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Grading</span>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#1A1918', fontFamily: "'Montserrat', sans-serif" }}>{product.clarity}</p>
            </div>
            <div>
              <span style={{ fontSize: '10px', color: '#8A847C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Cut</span>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#1A1918', fontFamily: "'Montserrat', sans-serif" }}>Ideal Hearts & Arrows</p>
            </div>
            <div>
              <span style={{ fontSize: '10px', color: '#8A847C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Certification</span>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#1A1918', fontFamily: "'Montserrat', sans-serif" }}>GIA Dossier Included</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#55514B' }}>
              <Shield size={14} color="#C5A059" />
              <span>Lifetime Atelier Warranty & Free Resizing</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#55514B' }}>
              <Award size={14} color="#C5A059" />
              <span>100% Conflict-Free Kimberley Process Certified</span>
            </div>
          </div>

          <button
            onClick={() => {
              onAddToBag(product);
              onClose();
            }}
            className="btn-gold"
            style={{
              padding: '14px',
              borderRadius: '30px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '11px',
            }}
          >
            Add To Bag • {product.price}
          </button>
        </div>
      </div>
    </div>
  );
}
