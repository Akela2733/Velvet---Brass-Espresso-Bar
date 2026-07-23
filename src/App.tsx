import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuHighlights } from './components/MenuHighlights';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { StorySection } from './components/StorySection';
import { AppShowcase } from './components/AppShowcase';
import { ReserveCTA } from './components/ReserveCTA';
import { Footer } from './components/Footer';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { CoffeeDetailModal } from './components/CoffeeDetailModal';
import { ReservationModal } from './components/ReservationModal';
import { CoffeeItem } from './data/coffeeData';
import { StackedSection } from './components/StackedSection';

export default function App() {
  // Lenis smooth scroll initialization
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Cart State
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Reservation Modal State
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);

  // Selected Product Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<CoffeeItem | null>(null);

  // Category Filter State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleAddToCart = (
    item: CoffeeItem,
    milk = 'Steamed Oat',
    sweetness = 'Standard'
  ) => {
    setCartEntries((prev) => {
      const existingIndex = prev.findIndex((e) => e.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { item, quantity: 1, milk, sweetness }];
    });
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((entry) => {
          if (entry.item.id === id) {
            const newQty = entry.quantity + delta;
            return newQty > 0 ? { ...entry, quantity: newQty } : null;
          }
          return entry;
        })
        .filter(Boolean) as CartEntry[]
    );
  };

  const handleClearCart = () => {
    setCartEntries([]);
  };

  const totalCartCount = cartEntries.reduce((acc, entry) => acc + entry.quantity, 0);

  const handleViewMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#F0EAE1] font-sans selection:bg-[#C88A4B] selection:text-[#F0EAE1] overflow-x-hidden">
      {/* Navigation Header */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReserve={() => setIsReserveModalOpen(true)}
      />

      {/* Main Content Sections with Sticky Overlapping Card Stacking Parallax */}
      <main className="relative">
        
        {/* Section 1: Hero */}
        <StackedSection zIndex={10}>
          <Hero
            onSelectCategory={(category) => {
              setSelectedCategory(category);
              handleViewMenu();
            }}
            onViewMenu={handleViewMenu}
          />
        </StackedSection>

        {/* Section 2: Crafted With Mastery (Menu Highlights) */}
        <StackedSection zIndex={20} id="menu">
          <MenuHighlights
            selectedCategory={selectedCategory}
            onAddToCart={handleAddToCart}
            onSelectProduct={(item) => setSelectedProduct(item)}
          />
        </StackedSection>

        {/* Section 3: Interactive Espresso Presentation */}
        <StackedSection zIndex={30}>
          <InteractiveShowcase onAddToCart={handleAddToCart} />
        </StackedSection>

        {/* Section 4: Craft Journey Story */}
        <StackedSection zIndex={40}>
          <StorySection />
        </StackedSection>

        {/* Section 5: Mobile App Showcase */}
        <StackedSection zIndex={50}>
          <AppShowcase onAddToCart={handleAddToCart} />
        </StackedSection>

        {/* Section 6: Reserve Table CTA */}
        <StackedSection zIndex={60}>
          <ReserveCTA
            isOpenModal={isReserveModalOpen}
            onCloseModal={() => setIsReserveModalOpen(false)}
            onOpenModal={() => setIsReserveModalOpen(true)}
          />
        </StackedSection>

      </main>

      {/* Footer with Scattered Bean SVG Pattern */}
      <div className="relative z-[70] bg-[#000000]">
        <Footer />
      </div>

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartEntries={cartEntries}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={handleClearCart}
      />

      {/* Coffee Product Customization Modal */}
      <CoffeeDetailModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Global Table Reservation Modal Popup */}
      <ReservationModal
        isOpen={isReserveModalOpen}
        onClose={() => setIsReserveModalOpen(false)}
      />
    </div>
  );
}
