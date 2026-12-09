import React from 'react';
import { X, Trash2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  items = [],
  onRemoveItem
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
    return acc + numericPrice * (item.quantity || 1);
  }, 0);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(26, 25, 24, 0.45)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '460px',
          height: '100%',
          backgroundColor: '#FAF7F2',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 10,
        }}
      >
        <div
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid rgba(197, 160, 89, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FFFFFF',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: '18px',
                letterSpacing: '0.15em',
                color: '#1A1918',
                fontWeight: 600,
              }}
            >
              YOUR SHOPPING BAG
            </span>
            <span style={{ marginLeft: '8px', color: '#A6823B', fontSize: '13px' }}>
              ({items.reduce((acc, i) => acc + (i.quantity || 1), 0)})
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Bag"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#55514B',
              padding: '6px',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
          {items.length === 0 ? (
            <div
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: '#7A756D',
              }}
            >
              <Sparkles size={36} color="#C5A059" style={{ marginBottom: '16px', opacity: 0.7 }} />
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '22px',
                  color: '#1A1918',
                  marginBottom: '8px',
                }}
              >
                Your bag is currently empty
              </p>
              <p style={{ fontSize: '12px', fontFamily: "'Montserrat', sans-serif", maxWidth: '240px' }}>
                Explore our fine jewellery collection to discover timeless brilliance.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {items.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    paddingBottom: '20px',
                    borderBottom: '1px solid rgba(197, 160, 89, 0.15)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: '84px',
                      height: '84px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      border: '1px solid rgba(197, 160, 89, 0.2)',
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <h4
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: '18px',
                          fontWeight: 600,
                          color: '#1A1918',
                        }}
                      >
                        {item.title}
                      </h4>
                      <span
                        style={{
                          fontFamily: "'Cinzel', serif",
                          fontSize: '14px',
                          fontWeight: 600,
                          color: '#C5A059',
                        }}
                      >
                        {item.price}
                      </span>
                    </div>

                    <p
                      style={{
                        fontSize: '11px',
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#7A756D',
                        marginBottom: '6px',
                      }}
                    >
                      {item.selectedMetal || '18K White Gold'} • {item.carats}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#1A1918' }}>Qty: {item.quantity || 1}</span>
                      <button
                        onClick={() => onRemoveItem(index)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#A6823B',
                          fontSize: '11px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Trash2 size={13} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div
            style={{
              padding: '24px 28px',
              borderTop: '1px solid rgba(197, 160, 89, 0.2)',
              backgroundColor: '#FFFFFF',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '16px',
                fontSize: '11px',
                color: '#55514B',
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              <ShieldCheck size={16} color="#C5A059" />
              <span>Complimentary insured shipping & security valuation</span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '18px',
                fontSize: '16px',
              }}
            >
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Estimated Total:
              </span>
              <span style={{ fontFamily: "'Cinzel', serif", fontWeight: 600, color: '#1A1918', fontSize: '20px' }}>
                ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </span>
            </div>

            <button
              onClick={() => alert('Proceeding to White-Glove Concierge Checkout...')}
              className="btn-gold"
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '30px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontSize: '12px',
              }}
            >
              <span>Checkout Concierge</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
