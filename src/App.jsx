import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroScrollSection from './components/HeroScrollSection';
import CollectionSection from './components/CollectionSection';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import SearchModal from './components/SearchModal';
import Footer from './components/Footer';
import LuxuryPreloader from './components/LuxuryPreloader';

export default function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState([
    {
      id: 'ring-1',
      title: 'Engagement Rings',
      subtitle: 'The Solitaire Reverie',
      price: '$14,800',
      carats: '3.50 ct',
      selectedMetal: '18K Yellow Gold',
      image: '/assets/products/engagement_ring.webp',
      quantity: 1,
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Wishlist state
  const [wishlistIds, setWishlistIds] = useState(['ring-1', 'neck-1']);

  // Modals state
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Preloader progress handler
  const handleProgressUpdate = useCallback((progress) => {
    setLoadProgress(progress);
    if (progress >= 100) {
      setTimeout(() => {
        setIsLoaded(true);
      }, 350);
    }
  }, []);

  // Cart Handlers
  const handleAddToBag = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.selectedMetal === product.selectedMetal);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.selectedMetal === product.selectedMetal
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveCartItem = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  // Wishlist Toggle
  const handleToggleWishlist = (id) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  // Scroll to Collection
  const handleScrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#FAF7F2', color: '#1A1918' }}>
      {/* 1. Luxury Preloader */}
      <LuxuryPreloader progress={loadProgress} isLoaded={isLoaded} />

      {/* 2. Minimal Transparent Navbar */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => handleScrollToCollection()}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigateToCollection={handleScrollToCollection}
      />

      {/* 3. Pinned Full-Screen Cinematic 3D Scroll Hero Section */}
      <HeroScrollSection
        onProgressUpdate={handleProgressUpdate}
        onExploreClick={() => handleScrollToCollection()}
      />

      {/* 4. Luxury 3-Card Collection Section */}
      <CollectionSection
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
        wishlistIds={wishlistIds}
        onQuickView={(product) => setQuickViewProduct(product)}
      />

      {/* 5. Luxury Footer */}
      <Footer />

      {/* 6. Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveCartItem}
      />

      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectTerm={() => {
          handleScrollToCollection();
        }}
      />
    </div>
  );
}
