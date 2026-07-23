import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { Flame, Compass, Droplet, Sparkles, ArrowRight } from 'lucide-react';

export const StorySection: React.FC = () => {
  const [activeBeat, setActiveBeat] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });
  const cupParallaxY = useTransform(smoothProgress, [0, 1], [-40, 60]);
  const cupRotateScroll = useTransform(smoothProgress, [0, 1], [-15, 15]);
  const beansParallaxY = useTransform(smoothProgress, [0, 1], [-80, 80]);

  const storyBeats = [
    {
      step: '01',
      title: 'Single-Origin Sourcing',
      subtitle: 'Volcanic Soil & High Altitude',
      description: 'We partner directly with family estates in Yirgacheffe and Tarrazú above 1,800m elevation. Hand-picked ripe red cherries preserved with eco-pulped natural fermentation.',
      badge: 'Bean • Ethically Harvested',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
      icon: Compass,
      price: '$3.50',
    },
    {
      step: '02',
      title: 'Precision Micro-Roasting',
      subtitle: 'Custom Thermal Profiling',
      description: 'Every batch is air-roasted in small 5kg copper drums. We monitor moisture loss and crack timing to lock in dark cherry, bergamot, and roasted hazelnut notes.',
      badge: 'Grind • Medium Roast',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      icon: Flame,
      price: '$4.20',
    },
    {
      step: '03',
      title: 'Velvet Extraction & Pour',
      subtitle: '9-Bar Pressure & Microfoam',
      description: 'Extracted through custom brass portafilters at 93.5°C water temperature. Finished with 65°C textured oat micro-foam for a silky crema with hand-poured rosette art.',
      badge: 'Pour • 9-Bar Extraction',
      image: '/cafe_latte_doodle.jpg',
      icon: Droplet,
      price: '$2.50',
    },
  ];

  // Auto cycling
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBeat((prev) => (prev + 1) % storyBeats.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [storyBeats.length]);

  return (
    <section id="story" ref={sectionRef} className="py-28 bg-[#000000] relative text-[#F0EAE1] overflow-hidden border-y border-[#C88A4B]/30">
      {/* Subtle Grain Overlay */}
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      {/* Radial Luminous Golden Background Glow */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-[#E5B880]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side — Story Steps & Text */}
          <div className="lg:col-span-6 space-y-8">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#000000] border border-[#C88A4B]/40 text-xs font-mono text-[#C88A4B]">
              <Sparkles className="w-3.5 h-3.5 text-[#E5B880]" />
              <span>THE CRAFT JOURNEY</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F0EAE1] leading-tight">
              From Single-Origin Bean To <span className="italic font-normal text-[#C88A4B]">Velvet Extraction</span>
            </h2>

            {/* Beat Selector Pills */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {storyBeats.map((beat, idx) => {
                const isActive = activeBeat === idx;
                return (
                  <button
                    key={beat.step}
                    onClick={() => setActiveBeat(idx)}
                    className={`p-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#C88A4B]/25 border-[#E5B880] text-[#F0EAE1]'
                        : 'bg-[#000000]/60 border-[#C88A4B]/20 text-[#9A938A] hover:border-[#C88A4B]/40'
                    }`}
                  >
                    <span className="text-xs font-mono text-[#E5B880] block">{beat.step}</span>
                    <span className="text-sm font-semibold block mt-0.5 truncate">{beat.title.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Beat Animated Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBeat}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-4 pt-2"
              >
                <div className="flex items-center gap-2 text-[#E5B880] font-mono text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#C88A4B]" />
                  <span>{storyBeats[activeBeat].subtitle}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#F0EAE1]">
                  {storyBeats[activeBeat].title}
                </h3>

                <p className="text-base text-[#9A938A] leading-relaxed font-sans">
                  {storyBeats[activeBeat].description}
                </p>

                <div className="pt-4 flex items-center gap-4">
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C88A4B] hover:bg-[#E5B880] text-[#F0EAE1] hover:text-[#000000] text-sm font-semibold transition-all duration-200 shadow-lg shadow-[#C88A4B]/30 border border-[#E5B880]/40 font-bold"
                  >
                    <span>Taste The Extraction</span>
                    <ArrowRight className="w-4 h-4 text-[#E5B880] group-hover:text-[#000000]" />
                  </a>

                  <span className="text-xs font-mono text-[#9A938A]">
                    Step {activeBeat + 1} of 3
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Right Side — Circular Coffee Image with Scroll Parallax */}
          <motion.div style={{ y: cupParallaxY }} className="lg:col-span-6 relative flex items-center justify-center py-8">
            
            {/* Outer Circular Halo Rings */}
            <div className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full border border-[#C88A4B]/30 animate-spin-slow" />
            <div className="absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full border border-dashed border-[#E5B880]/20" />

            {/* Main Circular Cropped Coffee Cup Image with Scroll Rotate */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBeat}
                style={{ rotate: cupRotateScroll }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden border-8 border-[#000000] shadow-2xl"
              >
                <img
                  src={storyBeats[activeBeat].image}
                  alt={storyBeats[activeBeat].title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Floating Price Badge Pill */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 right-4 sm:right-8 z-20 bg-[#000000] text-[#F0EAE1] px-5 py-2.5 rounded-full shadow-2xl border border-[#C88A4B] flex items-center gap-2 font-mono font-bold text-lg"
            >
              <span className="text-xs text-[#E5B880] font-normal uppercase">Fresh</span>
              <span>{storyBeats[activeBeat].price}</span>
            </motion.div>

            {/* Scattered Parallax Coffee Beans */}
            <motion.div style={{ y: beansParallaxY }} className="absolute inset-0 pointer-events-none z-10 opacity-75">
              {/* Bean 1 */}
              <div className="absolute top-4 left-10 text-[#C88A4B]">
                <svg width="28" height="20" viewBox="0 0 24 16" fill="currentColor">
                  <path d="M12 0C6 0 0 4 0 8s6 8 12 8 12-4 12-8-6-8-12-8zm0 12c-3 0-5-2-5-4s2-4 5-4 5 2 5 4-2 4-5 4z"/>
                </svg>
              </div>

              {/* Bean 2 */}
              <div className="absolute bottom-12 left-6 text-[#C88A4B]/40">
                <svg width="32" height="22" viewBox="0 0 24 16" fill="currentColor">
                  <path d="M12 0C6 0 0 4 0 8s6 8 12 8 12-4 12-8-6-8-12-8zm0 12c-3 0-5-2-5-4s2-4 5-4 5 2 5 4-2 4-5 4z"/>
                </svg>
              </div>

              {/* Bean 3 */}
              <div className="absolute top-20 right-2 text-[#E5B880]">
                <svg width="24" height="18" viewBox="0 0 24 16" fill="currentColor">
                  <path d="M12 0C6 0 0 4 0 8s6 8 12 8 12-4 12-8-6-8-12-8zm0 12c-3 0-5-2-5-4s2-4 5-4 5 2 5 4-2 4-5 4z"/>
                </svg>
              </div>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
