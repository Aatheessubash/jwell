import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar({
  cartCount = 0,
  wishlistCount = 0,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onNavigateToCollection
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 100,
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          padding: isScrolled ? '14px 36px' : '24px 48px',
          backgroundColor: isScrolled ? 'rgba(250, 247, 242, 0.92)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(197, 160, 89, 0.2)' : '1px solid transparent',
        }}
      >
        <div
          style={{
            maxWidth: '1680px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Left Menu */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '32px',
            }}
            className="hidden-mobile"
          >
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '12px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#1A1918',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C5A059')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1918')}
            >
              Overview
            </a>

            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateToCollection) onNavigateToCollection();
              }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '12px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#1A1918',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C5A059')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1918')}
            >
              Collection
            </a>

            <a
              href="#rings"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateToCollection) onNavigateToCollection('rings');
              }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '12px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#1A1918',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C5A059')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1918')}
            >
              Rings
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateToCollection) onNavigateToCollection('about');
              }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '12px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#1A1918',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C5A059')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1918')}
            >
              About
            </a>
          </nav>

          {/* Center Brand Logo */}
          <div style={{ textAlign: 'center' }}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: isScrolled ? '19px' : '23px',
                fontWeight: 600,
                letterSpacing: '0.36em',
                color: '#1A1918',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
              }}
            >
              <Sparkles size={16} color="#C5A059" />
              <span>LUSTUM NURES</span>
            </a>
          </div>

          {/* Right Action Icons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '22px',
            }}
          >
            <button
              onClick={onOpenSearch}
              aria-label="Search Collection"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#1A1918',
                padding: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C5A059')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1918')}
            >
              <Search size={18} strokeWidth={1.5} />
            </button>

            <button
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#1A1918',
                padding: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C5A059')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1918')}
            >
              <Heart size={18} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '0px',
                    right: '0px',
                    backgroundColor: '#C5A059',
                    color: '#FAF7F2',
                    fontSize: '9px',
                    fontWeight: 600,
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenCart}
              aria-label="Shopping Bag"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#1A1918',
                padding: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C5A059')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1A1918')}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '0px',
                    right: '0px',
                    backgroundColor: '#1A1918',
                    color: '#FAF7F2',
                    fontSize: '9px',
                    fontWeight: 600,
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #C5A059',
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="show-mobile-only"
              aria-label="Toggle menu"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#1A1918',
                padding: '6px',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99,
            backgroundColor: '#FAF7F2',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '18px',
              letterSpacing: '0.2em',
              color: '#1A1918',
              textDecoration: 'none',
            }}
          >
            Overview
          </a>
          <a
            href="#collection"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (onNavigateToCollection) onNavigateToCollection();
            }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '18px',
              letterSpacing: '0.2em',
              color: '#1A1918',
              textDecoration: 'none',
            }}
          >
            Collection
          </a>
          <a
            href="#rings"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (onNavigateToCollection) onNavigateToCollection('rings');
            }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '18px',
              letterSpacing: '0.2em',
              color: '#1A1918',
              textDecoration: 'none',
            }}
          >
            Rings
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (onNavigateToCollection) onNavigateToCollection('about');
            }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '18px',
              letterSpacing: '0.2em',
              color: '#1A1918',
              textDecoration: 'none',
            }}
          >
            About
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile-only { display: flex !important; }
        }
      `}</style>
    </>
  );
}
