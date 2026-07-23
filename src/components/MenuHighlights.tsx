import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { ShoppingCart, Heart, Check } from 'lucide-react';
import { COFFEE_ITEMS, CoffeeItem } from '../data/coffeeData';

interface MenuHighlightsProps {
  selectedCategory: string;
  onAddToCart: (item: CoffeeItem) => void;
  onSelectProduct: (item: CoffeeItem) => void;
}

// 3D Tilt Card Component
const TiltProductCard: React.FC<{
  item: CoffeeItem;
  onAddToCart: (item: CoffeeItem) => void;
  onSelectProduct: (item: CoffeeItem) => void;
}> = ({ item, onAddToCart, onSelectProduct }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Mouse tilt values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleAddCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(item);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1200);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelectProduct(item)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="relative group cursor-pointer"
    >
      {/* Golden Rim Light Outer Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#E5B880]/25 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none" />

      {/* Card Body - Pure Pitch Black card */}
      <div className="relative bg-[#000000] text-[#F0EAE1] rounded-3xl pt-16 pb-6 px-6 border border-[#C88A4B]/35 shadow-xl group-hover:border-[#E5B880]/70 transition-colors duration-300">
        
        {/* Top-Down Circular Coffee Image */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-[#000000] shadow-2xl group-hover:scale-105 transition-transform duration-300 bg-[#000000]">
          <img
            src={item.topDownImage}
            alt={item.name}
            className="w-full h-full object-cover group-hover:rotate-12 transition-transform duration-700"
          />
        </div>

        {/* Title & Description */}
        <div className="text-center space-y-2 mt-2">
          <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#C88A4B]/20 text-[10px] font-mono text-[#E5B880] font-semibold uppercase tracking-wider border border-[#C88A4B]/40">
            {item.origin.split(',')[0]}
          </div>

          <h3 className="font-display text-xl font-bold text-[#F0EAE1] group-hover:text-[#E5B880] transition-colors duration-200">
            {item.name}
          </h3>

          <p className="text-xs text-[#9A938A] font-sans line-clamp-2 min-h-[32px]">
            {item.shortDesc}
          </p>
        </div>

        {/* Action Controls & Price Tag */}
        <div className="mt-6 pt-4 border-t border-[#F0EAE1]/10 flex items-center justify-between">
          
          {/* Cart & Heart Buttons */}
          <div className="flex items-center gap-2">
            {/* Spring Cart Add */}
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={handleAddCartClick}
              title="Add to order"
              className={`p-2.5 rounded-full transition-all duration-300 ${
                addedSuccess
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C88A4B]/25 hover:bg-[#C88A4B] text-[#F0EAE1] border border-[#C88A4B]/40'
              }`}
            >
              {addedSuccess ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
            </motion.button>

            {/* Favorite Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
              title="Favorite"
              className={`p-2.5 rounded-full transition-colors duration-200 ${
                isLiked
                  ? 'text-rose-500 bg-rose-500/10'
                  : 'text-[#9A938A] hover:text-rose-400 hover:bg-[#F0EAE1]/5'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Price Badge Pill */}
          <div className="bg-[#C88A4B] text-[#F0EAE1] px-4 py-1.5 rounded-full text-sm font-mono font-bold shadow-md border border-[#E5B880]/40">
            ${item.price.toFixed(2)}
          </div>

        </div>

      </div>
    </motion.div>
  );
};

export const MenuHighlights: React.FC<MenuHighlightsProps> = ({
  selectedCategory,
  onAddToCart,
  onSelectProduct,
}) => {
  const [activeTab, setActiveTab] = useState<string>(selectedCategory || 'all');

  const categories = [
    { id: 'all', label: 'All Offerings' },
    { id: 'espresso', label: 'Espresso Bar' },
    { id: 'milk', label: 'Velvet Milk' },
    { id: 'cold', label: 'Cold & Nitro' },
  ];

  const filteredItems = COFFEE_ITEMS.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  return (
    <section id="menu" className="py-24 bg-[#000000] relative overflow-hidden">
      {/* Background Section Accent Grain & Light */}
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono text-[#E5B880] uppercase tracking-widest block mb-2">
              ✦ ARTISANAL SELECTION
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F0EAE1]">
              Crafted With <span className="italic text-[#C88A4B] font-normal">Mastery</span>
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-[#000000] p-1.5 rounded-full border border-[#C88A4B]/35">
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#C88A4B] text-[#F0EAE1] shadow-md font-semibold border border-[#E5B880]/40'
                    : 'text-[#9A938A] hover:text-[#F0EAE1] hover:bg-[#C88A4B]/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-8 pt-8">
          {filteredItems.map((item) => (
            <TiltProductCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
