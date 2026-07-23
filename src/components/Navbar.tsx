import React, { useState, useEffect } from 'react';
import { Coffee, ShoppingBag, Calendar, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReserve: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOpenReserve }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3 bg-black/90 backdrop-blur-md border-b border-[#C88A4B]/30 shadow-2xl'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="group flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-[#C88A4B] flex items-center justify-center text-[#F0EAE1] shadow-lg group-hover:bg-[#E5B880] transition-colors duration-300">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#F0EAE1] block">
              Velvet <span className="text-[#C88A4B] font-normal">&</span> Brass
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#9A938A] uppercase block -mt-1">
              Artisanal Espresso Bar
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 bg-black/80 backdrop-blur-md px-6 py-2.5 rounded-full border border-[#C88A4B]/25">
          {[
            { label: 'Home', id: 'home' },
            { label: 'Coffee Menu', id: 'menu' },
            { label: 'About Us', id: 'story' },
            { label: 'App', id: 'app' },
            { label: 'Contact Us', id: 'contact' },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-sm font-sans text-[#F0EAE1]/80 hover:text-[#E5B880] transition-colors duration-200 cursor-pointer relative group"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#C88A4B] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3">
          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            aria-label="View Order Cart"
            className="relative p-2.5 rounded-full bg-black/80 hover:bg-[#C88A4B]/25 text-[#F0EAE1] border border-[#C88A4B]/40 transition-all duration-300 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-[#F0EAE1]" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-[#C88A4B] text-[#F0EAE1] text-[10px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md border border-[#E5B880]"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          {/* Reserve Table Pill Button */}
          <button
            onClick={onOpenReserve}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-[#E5B880]/30 cursor-pointer border border-[#E5B880]/40"
          >
            <Calendar className="w-4 h-4 text-[#F0EAE1]" />
            <span>Reserve Table</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-[#F0EAE1] rounded-full bg-black border border-[#C88A4B]/40"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-[#C88A4B]/25 px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Coffee Menu', id: 'menu' },
                { label: 'About Us', id: 'story' },
                { label: 'App Available', id: 'app' },
                { label: 'Contact Us', id: 'contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left text-base text-[#F0EAE1] py-2 border-b border-[#C88A4B]/15 hover:text-[#E5B880]"
                >
                  {link.label}
                </button>
              ))}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReserve();
                }}
                className="w-full mt-2 py-3 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] font-medium text-center flex items-center justify-center gap-2 border border-[#E5B880]/40"
              >
                <Calendar className="w-4 h-4 text-[#F0EAE1]" />
                Reserve Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
