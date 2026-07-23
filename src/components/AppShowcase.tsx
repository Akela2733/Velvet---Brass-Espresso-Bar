import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'motion/react';
import { Coffee, Heart, ShoppingBag, Smartphone, Zap, Check } from 'lucide-react';
import { CoffeeItem } from '../data/coffeeData';

interface AppShowcaseProps {
  onAddToCart?: (item: CoffeeItem) => void;
}

export const AppShowcase: React.FC<AppShowcaseProps> = ({ onAddToCart }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const [liked1, setLiked1] = useState(false);
  const [liked2, setLiked2] = useState(true);
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Mouse tilt
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  // Scroll Parallax Tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });
  const phone1ParallaxY = useTransform(smoothProgress, [0, 1], [60, -60]);
  const phone2ParallaxY = useTransform(smoothProgress, [0, 1], [110, -110]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleAddLatteCart = () => {
    if (onAddToCart) {
      onAddToCart({
        id: 'latte-grand-app',
        name: 'Latte Grand',
        category: 'milk',
        price: 3.50,
        rating: 5.0,
        reviewsCount: 230,
        description: 'Single-origin espresso layered with oat micro-foam milk and hand poured heart crema art.',
        shortDesc: 'Oat Micro-foam Milk, Ristretto Shot, 280 ml',
        origin: 'Antioquia, Colombia',
        roastLevel: 'Medium Roast',
        notes: ['Silky Foam', 'Dark Cocoa'],
        image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80',
        topDownImage: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80',
        calories: '120 kcal',
        volume: '280 ml',
      });
    }
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1400);
  };

  return (
    <section ref={sectionRef} id="app" className="py-28 bg-[#000000] relative overflow-hidden text-[#F0EAE1]">
      {/* Background Soft Golden Glows */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 bg-[#E5B880]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          
          {/* Left Column — 2 Phone Mockups with Dual Parallax Motion */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[520px] py-6">
            
            {/* Phone 1 — Left App Home Screen with Parallax Y */}
            <motion.div
              style={{ rotateX, rotateY, y: phone1ParallaxY, zIndex: 10 }}
              className="w-64 sm:w-72 bg-[#000000] text-[#F0EAE1] rounded-[40px] p-4 shadow-2xl border-4 border-[#C88A4B]/40 relative transform -rotate-6 hover:rotate-0 transition-transform duration-500"
            >
              {/* Phone Notch */}
              <div className="w-24 h-4 bg-[#C88A4B]/30 rounded-full mx-auto mb-3" />

              {/* Mobile App Header */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs text-[#9A938A]">
                  <span className="font-mono">Velvet Bar</span>
                  <Coffee className="w-4 h-4 text-[#C88A4B]" />
                </div>
                <h4 className="font-display font-bold text-lg text-[#F0EAE1] leading-tight">
                  Coffee <br /><span className="text-[#C88A4B]">Order Ahead</span>
                </h4>
              </div>

              {/* Mobile Category Icons */}
              <div className="flex items-center justify-between gap-1 mb-4 bg-[#C88A4B]/10 p-2 rounded-2xl border border-[#C88A4B]/25">
                {['Espresso', 'Velvet', 'Nitro', 'Beans'].map((cat, i) => (
                  <div
                    key={cat}
                    className={`text-[9px] font-mono px-2 py-1 rounded-xl font-semibold ${
                      i === 1 ? 'bg-[#C88A4B] text-[#F0EAE1]' : 'text-[#9A938A]'
                    }`}
                  >
                    {cat}
                  </div>
                ))}
              </div>

              {/* Mini Product Cards */}
              <div className="space-y-2 mb-4">
                <div className="bg-[#000000] p-2.5 rounded-2xl flex items-center gap-3 border border-[#C88A4B]/25">
                  <img
                    src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=200&q=80"
                    alt="Americano"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold block truncate text-[#F0EAE1]">Americano</span>
                    <span className="text-[10px] text-[#9A938A] block">100% Arabica</span>
                  </div>
                  <span className="text-xs font-mono font-bold bg-[#C88A4B] text-[#F0EAE1] px-2 py-0.5 rounded-full">$2.50</span>
                </div>

                <div className="bg-[#000000] text-[#F0EAE1] p-2.5 rounded-2xl flex items-center gap-3 border border-[#C88A4B]/25">
                  <img
                    src="https://images.unsplash.com/photo-1585494156145-1c60a4fe952b?auto=format&fit=crop&w=200&q=80"
                    alt="Cappuccino"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold block truncate">Cappuccino</span>
                    <span className="text-[10px] text-[#9A938A] block">Milk 50%</span>
                  </div>
                  <span className="text-xs font-mono font-bold bg-[#C88A4B] text-[#F0EAE1] px-2 py-0.5 rounded-full">$3.20</span>
                </div>
              </div>

              {/* Mobile App Navigation Bar */}
              <div className="bg-[#000000] text-[#F0EAE1] p-2 rounded-2xl flex items-center justify-around text-xs mt-2 border border-[#C88A4B]/20">
                <Coffee className="w-4 h-4 text-[#C88A4B]" />
                <ShoppingBag className="w-4 h-4 text-[#9A938A]" />
                <button onClick={() => setLiked1(!liked1)} className="cursor-pointer">
                  <Heart className={`w-4 h-4 ${liked1 ? 'text-rose-500 fill-current' : 'text-[#9A938A]'}`} />
                </button>
              </div>
            </motion.div>

            {/* Phone 2 — Right Product Detail Screen with Higher Rate Parallax */}
            <motion.div
              style={{ rotateX, rotateY, y: phone2ParallaxY, zIndex: 20 }}
              className="w-64 sm:w-72 bg-[#000000] text-[#F0EAE1] rounded-[40px] p-4 shadow-2xl border-4 border-[#C88A4B]/40 relative transform rotate-6 hover:rotate-0 transition-transform duration-500 -ml-12 sm:-ml-16 mt-12"
            >
              {/* Notch */}
              <div className="w-24 h-4 bg-[#C88A4B]/30 rounded-full mx-auto mb-2" />

              {/* Back & Title */}
              <div className="text-xs font-mono text-[#9A938A] mb-2">‹ Back to Menu</div>

              {/* Floating Top-Down Latte Cup in Center */}
              <div className="relative my-3 flex items-center justify-center">
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#C88A4B]/40 shadow-xl bg-[#000000]">
                  <img
                    src="https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80"
                    alt="Latte Grand"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-1 mb-3">
                <h5 className="font-display font-bold text-base text-[#F0EAE1]">Latte Grand</h5>
                <p className="text-[10px] text-[#9A938A] leading-tight">
                  Single-origin espresso layered with oat micro-foam milk and hand poured heart crema art.
                </p>
              </div>

              {/* Price & Add To Cart Button */}
              <div className="bg-[#000000] text-[#F0EAE1] p-3 rounded-2xl flex items-center justify-between border border-[#C88A4B]/25">
                <div>
                  <span className="text-[9px] text-[#9A938A] uppercase block">Total Price</span>
                  <span className="text-sm font-mono font-bold text-[#E5B880]">$3.50</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLiked2(!liked2)}
                    className="p-1.5 rounded-full bg-[#C88A4B]/20 text-rose-400 cursor-pointer"
                  >
                    <Heart className={`w-3.5 h-3.5 ${liked2 ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={handleAddLatteCart}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all duration-300 flex items-center gap-1 cursor-pointer ${
                      addedSuccess
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#000000]'
                    }`}
                  >
                    {addedSuccess ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Added!</span>
                      </>
                    ) : (
                      <span>Add To Cart +</span>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column — Descriptive Copy & Download Buttons */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#000000] border border-[#C88A4B]/40 text-xs font-mono text-[#C88A4B]">
              <Smartphone className="w-3.5 h-3.5 text-[#E5B880]" />
              <span>MOBILE REWARDS & ORDERING</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F0EAE1] leading-tight">
              Velvet App Is <span className="italic font-normal text-[#C88A4B]">Available</span>
            </h2>

            <p className="text-base text-[#9A938A] leading-relaxed font-sans">
              Skip the morning line, schedule exact pick-up times, customize your microfoam and milk ratios, and earn 10 Roast Points for every artisanal espresso ordered.
            </p>

            {/* Feature Bullets */}
            <div className="space-y-3 pt-2">
              {[
                { title: 'Order Ahead & Track Extraction', desc: 'Real-time timer from portafilter pull to counter' },
                { title: 'Custom Drink Builder', desc: 'Specify exact milk temp, syrup drops, & shot count' },
                { title: 'Exclusive Member Tastings', desc: 'First access to rare limited micro-lot beans' },
              ].map((feat) => (
                <div key={feat.title} className="flex items-start gap-3 p-3 rounded-2xl bg-[#000000] border border-[#C88A4B]/25">
                  <div className="p-2 rounded-xl bg-[#C88A4B]/20 text-[#E5B880] mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h6 className="text-sm font-semibold text-[#F0EAE1]">{feat.title}</h6>
                    <p className="text-xs text-[#9A938A]">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* App Store & Google Play Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => alert('Velvet & Brass iOS App available on Apple App Store!')}
                className="px-6 py-3 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#000000] font-medium text-sm transition-all duration-300 shadow-xl flex items-center gap-3 cursor-pointer border border-[#E5B880]/40 font-bold"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.36-.58.68-1.09 1.76-.95 2.8 1.01.08 2.05-.53 2.68-1.31z" />
                </svg>
                <span>App Store</span>
              </button>

              <button
                onClick={() => alert('Velvet & Brass Android App available on Google Play!')}
                className="px-6 py-3 rounded-full bg-[#000000] hover:bg-[#C88A4B]/20 border border-[#C88A4B] text-[#F0EAE1] font-medium text-sm transition-all duration-300 shadow-xl flex items-center gap-3 cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current text-[#E5B880]" viewBox="0 0 24 24">
                  <path d="M3 20.5v-17c0-.55.33-.87.82-.57l14.28 8.5c.49.29.49.85 0 1.14L3.82 21.07c-.49.3-.82-.02-.82-.57z" />
                </svg>
                <span>Google Play</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
