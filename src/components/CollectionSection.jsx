import React, { useState } from 'react';
import { Eye, Heart, ShoppingBag, Check, Sparkles } from 'lucide-react';

const PRODUCTS = [
  {
    id: 'ring-1',
    category: 'rings',
    tag: 'ICONIC SOLITAIRE',
    title: 'Engagement Rings',
    subtitle: 'The Solitaire Reverie',
    description: 'A 3.5-carat flawless brilliant diamond mounted in an ultra-fine 18K gold four-prong basket with hidden pavé diamond collar.',
    price: '$14,800',
    carats: '3.50 ct',
    clarity: 'VVS1 • Color D',
    metalOptions: ['18K Yellow Gold', 'Platinum', '18K Rose Gold'],
    image: '/assets/products/engagement_ring.webp',
  },
  {
    id: 'neck-1',
    category: 'necklaces',
    tag: 'HAUTE JOAILLERIE',
    title: 'Diamond Necklaces',
    subtitle: 'The Lumina Cascade',
    description: 'Hand-strung graduated diamond collar featuring an arresting pear-cut pendant, designed to mirror the graceful curves of the collarbone.',
    price: '$28,500',
    carats: '7.20 ct Total',
    clarity: 'Flawless • Color E',
    metalOptions: ['Platinum', '18K White Gold'],
    image: '/assets/products/diamond_necklace.webp',
  },
  {
    id: 'ear-1',
    category: 'earrings',
    tag: 'SIGNATURE PIECE',
    title: 'Signature Earrings',
    subtitle: 'The Celestial Drops',
    description: 'Fluid articulated drop earrings set with matched pear and brilliant round diamonds that shimmer with every gentle movement.',
    price: '$12,400',
    carats: '4.80 ct Pair',
    clarity: 'VVS2 • Color D',
    metalOptions: ['18K White Gold', 'Platinum', '18K Yellow Gold'],
    image: '/assets/products/signature_earrings.webp',
  }
];

export default function CollectionSection({
  onAddToBag,
  onToggleWishlist,
  wishlistIds = [],
  onQuickView
}) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedMetals, setSelectedMetals] = useState({
    'ring-1': '18K Yellow Gold',
    'neck-1': 'Platinum',
    'ear-1': '18K White Gold',
  });
  const [addedIds, setAddedIds] = useState({});

  const filteredProducts = selectedFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === selectedFilter);

  const handleAdd = (product) => {
    onAddToBag({
      ...product,
      selectedMetal: selectedMetals[product.id] || product.metalOptions[0]
    });
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  return (
    <section
      id="collection"
      style={{
        position: 'relative',
        zIndex: 20,
        backgroundColor: '#FAF7F2',
        padding: '120px 48px 160px',
        color: '#1A1918',
        borderTop: '1px solid rgba(197, 160, 89, 0.2)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '20px',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(197, 160, 89, 0.3)',
              marginBottom: '16px',
            }}
          >
            <Sparkles size={12} color="#C5A059" />
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.22em',
                color: '#A6823B',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              Curated Creations
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(36px, 4.2vw, 54px)',
              fontWeight: 400,
              letterSpacing: '-0.01em',
              marginBottom: '16px',
              color: '#1A1918',
            }}
          >
            The Permanent Collection
          </h2>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '19px',
              fontStyle: 'italic',
              color: '#6B665F',
              maxWidth: '620px',
              margin: '0 auto 36px',
              lineHeight: 1.5,
            }}
          >
            Handcrafted in our Geneva ateliers using conflict-free diamonds and recycled precious metals.
          </p>

          {/* Filter Pills */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '6px',
              backgroundColor: '#F2ECE1',
              borderRadius: '40px',
              border: '1px solid rgba(197, 160, 89, 0.25)',
            }}
          >
            {[
              { id: 'all', label: 'All Masterpieces' },
              { id: 'rings', label: 'Engagement Rings' },
              { id: 'necklaces', label: 'Diamond Necklaces' },
              { id: 'earrings', label: 'Signature Earrings' },
            ].map((tab) => {
              const isActive = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '24px',
                    border: 'none',
                    backgroundColor: isActive ? '#C5A059' : 'transparent',
                    color: isActive ? '#FFFFFF' : '#55514B',
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '11px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontWeight: isActive ? 600 : 400,
                    transition: 'all 0.25s ease',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Luxury Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '40px',
          }}
        >
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isJustAdded = addedIds[product.id];
            const currentMetal = selectedMetals[product.id] || product.metalOptions[0];

            return (
              <div
                key={product.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid rgba(197, 160, 89, 0.2)',
                  boxShadow: '0 12px 36px rgba(166, 130, 59, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                }}
              >
                {/* Image Showcase Container */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '380px',
                    backgroundColor: '#FAF7F2',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />

                  {/* Top Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '18px',
                      left: '18px',
                      backgroundColor: 'rgba(250, 247, 242, 0.95)',
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '9px',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#A6823B',
                      fontWeight: 600,
                    }}
                  >
                    {product.tag}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Wishlist"
                    style={{
                      position: 'absolute',
                      top: '18px',
                      right: '18px',
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid rgba(197, 160, 89, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: isWishlisted ? '#C5A059' : '#55514B',
                      transition: 'all 0.2s ease',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                    }}
                  >
                    <Heart
                      size={18}
                      fill={isWishlisted ? '#C5A059' : 'none'}
                      color={isWishlisted ? '#C5A059' : '#55514B'}
                    />
                  </button>

                  {/* Quick View Button */}
                  <button
                    onClick={() => onQuickView(product)}
                    style={{
                      position: 'absolute',
                      bottom: '16px',
                      right: '16px',
                      backgroundColor: 'rgba(250, 247, 242, 0.95)',
                      border: '1px solid rgba(197, 160, 89, 0.3)',
                      borderRadius: '24px',
                      padding: '6px 14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '10px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#1A1918',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <Eye size={12} />
                    <span>Quick View</span>
                  </button>
                </div>

                {/* Content Area */}
                <div style={{ padding: '28px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                    <h3
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: '26px',
                        fontWeight: 500,
                        color: '#1A1918',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {product.title}
                    </h3>
                    <span
                      style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '19px',
                        fontWeight: 600,
                        color: '#C5A059',
                      }}
                    >
                      {product.price}
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '11px',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: '#8A847C',
                      marginBottom: '12px',
                    }}
                  >
                    {product.subtitle}
                  </div>

                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: '15px',
                      color: '#5E5A54',
                      lineHeight: 1.5,
                      marginBottom: '20px',
                      flex: 1,
                    }}
                  >
                    {product.description}
                  </p>

                  {/* Carat & Clarity Specs */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '10px 14px',
                      backgroundColor: '#FAF7F2',
                      borderRadius: '8px',
                      marginBottom: '20px',
                      fontSize: '11px',
                      fontFamily: "'Montserrat', sans-serif",
                    }}
                  >
                    <div>
                      <span style={{ color: '#8A847C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Weight: </span>
                      <strong style={{ color: '#1A1918' }}>{product.carats}</strong>
                    </div>
                    <div style={{ color: 'rgba(197, 160, 89, 0.4)' }}>•</div>
                    <div>
                      <span style={{ color: '#8A847C', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Clarity: </span>
                      <strong style={{ color: '#1A1918' }}>{product.clarity}</strong>
                    </div>
                  </div>

                  {/* Metal Selector */}
                  <div style={{ marginBottom: '22px' }}>
                    <div
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: '10px',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: '#8A847C',
                        marginBottom: '8px',
                      }}
                    >
                      Precious Metal: <strong style={{ color: '#1A1918' }}>{currentMetal}</strong>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {product.metalOptions.map((metal) => {
                        const isMetalActive = currentMetal === metal;
                        return (
                          <button
                            key={metal}
                            onClick={() => setSelectedMetals((prev) => ({ ...prev, [product.id]: metal }))}
                            style={{
                              padding: '5px 12px',
                              borderRadius: '16px',
                              fontSize: '10px',
                              fontFamily: "'Montserrat', sans-serif",
                              border: isMetalActive ? '1px solid #C5A059' : '1px solid rgba(197, 160, 89, 0.25)',
                              backgroundColor: isMetalActive ? 'rgba(197, 160, 89, 0.12)' : 'transparent',
                              color: isMetalActive ? '#A6823B' : '#5E5A54',
                              cursor: 'pointer',
                              fontWeight: isMetalActive ? 600 : 400,
                              transition: 'all 0.2s',
                            }}
                          >
                            {metal}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => handleAdd(product)}
                      className={isJustAdded ? '' : 'btn-gold'}
                      style={{
                        flex: 1,
                        padding: '12px 20px',
                        borderRadius: '30px',
                        border: 'none',
                        backgroundColor: isJustAdded ? '#2E7D32' : undefined,
                        color: '#FFFFFF',
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: '11px',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {isJustAdded ? (
                        <>
                          <Check size={14} />
                          <span>Added To Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={14} />
                          <span>Add To Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
