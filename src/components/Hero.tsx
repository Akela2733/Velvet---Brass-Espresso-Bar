import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import gsap from 'gsap';
import { Coffee, Flame, CupSoda, Bean, ArrowDownRight } from 'lucide-react';

const heroVideo = '/989d06ab98a67a1de3e4b5960d58bb37.mp4';
const fallbackHeroVideo = '/assets/public/989d06ab98a67a1de3e4b5960d58bb37.mp4';

interface HeroProps {
  onSelectCategory: (category: string) => void;
  onViewMenu: () => void;
}

const VOID = '#000000';
const COPPER = '#C88A4B';
const EMBER = '#E5B880';
const STEAM = '#F0EAE1';
const SMOKE = '#9A938A';

export const Hero: React.FC<HeroProps> = ({ onSelectCategory, onViewMenu }) => {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const iconsRowRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [activeTab, setActiveTab] = useState<string>('espresso');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });

  // Scroll Parallax Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothScrollY = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

  // Parallax Transforms
  const textParallaxY = useTransform(smoothScrollY, [0, 1], [0, -80]);
  const videoParallaxY = useTransform(smoothScrollY, [0, 1], [0, 60]);
  const bgScale = useTransform(smoothScrollY, [0, 1], [1, 1.15]);
  const beansParallaxY = useTransform(smoothScrollY, [0, 1], [0, -140]);

  // GSAP Entrance Animations
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (headlineRef.current) {
      tl.fromTo(
        headlineRef.current.querySelectorAll('.hero-line'),
        { y: 60, opacity: 0, filter: 'blur(8px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.18 }
      );
    }

    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.6'
      );
    }

    if (iconsRowRef.current && iconsRowRef.current.children.length > 0) {
      tl.fromTo(
        Array.from(iconsRowRef.current.children),
        { scale: 0.8, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
        '-=0.4'
      );
    }
  }, []);

  // Video Autoplay Initialization
  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.defaultMuted = true;
      v.muted = true;
      const attemptPlay = () => {
        v.play().catch(() => {});
      };
      attemptPlay();
      v.addEventListener('canplay', attemptPlay, { once: true });
    }
  }, []);

  const handleMouseMoveBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setBtnPos({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeaveBtn = () => setBtnPos({ x: 0, y: 0 });

  const categoryIcons = [
    { id: 'espresso', label: 'Espresso Bar', icon: Coffee },
    { id: 'milk', label: 'Velvet Milk', icon: Flame },
    { id: 'cold', label: 'Nitro Cold Brew', icon: CupSoda },
    { id: 'beans', label: 'Micro Roasts', icon: Bean },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Soft Glow Parallax */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#E5B880]/10 rounded-full blur-[160px] pointer-events-none z-0"
      />

      {/* Floating Parallax Bean Accents */}
      <motion.div
        style={{ y: beansParallaxY }}
        className="absolute inset-0 pointer-events-none z-0 opacity-40"
      >
        <div className="absolute top-20 left-16 text-[#C88A4B] rotate-45">
          <svg width="32" height="22" viewBox="0 0 24 16" fill="currentColor">
            <path d="M12 0C6 0 0 4 0 8s6 8 12 8 12-4 12-8-6-8-12-8zm0 12c-3 0-5-2-5-4s2-4 5-4 5 2 5 4-2 4-5 4z"/>
          </svg>
        </div>
        <div className="absolute bottom-32 right-20 text-[#E5B880] -rotate-12">
          <svg width="38" height="26" viewBox="0 0 24 16" fill="currentColor">
            <path d="M12 0C6 0 0 4 0 8s6 8 12 8 12-4 12-8-6-8-12-8zm0 12c-3 0-5-2-5-4s2-4 5-4 5 2 5 4-2 4-5 4z"/>
          </svg>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Column Content with Scroll Parallax */}
        <motion.div style={{ y: textParallaxY }} className="lg:col-span-6 space-y-8">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-md text-xs font-mono bg-black border border-[#C88A4B]/60 text-[#F0EAE1]"
          >
            <span className="w-2 h-2 rounded-full animate-ping bg-[#E5B880]" />
            <span>WAKE UP TO SOMETHING SPECIAL</span>
          </div>

          <h1
            ref={headlineRef}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-[#F0EAE1]"
          >
            <span className="hero-line block">Coffee</span>
            <span className="hero-line block">
              The <span className="italic font-normal text-[#C88A4B]">Best</span> For You
            </span>
          </h1>

          <p ref={subtitleRef} className="text-base sm:text-lg font-sans max-w-lg leading-relaxed text-[#9A938A]">
            Single-origin Ethiopian & Colombian beans micro-roasted daily, extracted with precision
            temperature control and velvety micro-foam.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <motion.button
              ref={buttonRef}
              onMouseMove={handleMouseMoveBtn}
              onMouseLeave={handleMouseLeaveBtn}
              onClick={onViewMenu}
              animate={{ x: btnPos.x, y: btnPos.y }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="relative group px-8 py-4 rounded-full font-medium text-base shadow-2xl cursor-pointer overflow-hidden flex items-center gap-3 bg-[#C88A4B] hover:bg-[#E5B880] border border-[#E5B880]/40 text-[#F0EAE1] hover:text-[#000000] transition-all duration-300 font-bold"
            >
              <span className="relative z-10 font-sans font-semibold tracking-wide">
                View Menu
              </span>
              <ArrowDownRight className="relative z-10 w-5 h-5 transition-colors duration-200" />
            </motion.button>

            <span className="text-xs font-mono uppercase tracking-widest hidden sm:inline-block text-[#9A938A]">
              ✦ Handcrafted Daily
            </span>
          </div>

          <div ref={iconsRowRef} className="pt-6 flex items-center gap-4 border-t border-[#F0EAE1]/10">
            {categoryIcons.map((cat) => {
              const IconComp = cat.icon;
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveTab(cat.id);
                    onSelectCategory(cat.id);
                  }}
                  title={cat.label}
                  className="p-3.5 rounded-full border transition-all duration-300 cursor-pointer relative group"
                  style={
                    isSelected
                      ? { backgroundColor: COPPER, borderColor: EMBER, color: STEAM, transform: 'scale(1.1)' }
                      : { backgroundColor: VOID, borderColor: `${STEAM}26`, color: STEAM }
                  }
                >
                  <IconComp className="w-5 h-5" />
                  <span
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-mono px-2 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-30 border bg-black text-[#F0EAE1] border-[#C88A4B]/60"
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Hero Video Showcase Column with Reverse Parallax Offset */}
        <motion.div style={{ y: videoParallaxY }} className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-[460px] aspect-[9/16] sm:aspect-[3/4] flex items-center justify-center overflow-hidden bg-black rounded-3xl">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              disablePictureInPicture
              preload="auto"
              className="w-full h-full object-cover rounded-3xl bg-black"
            >
              <source src={heroVideo} type="video/mp4" />
              <source src={fallbackHeroVideo} type="video/mp4" />
            </video>
          </div>
        </motion.div>

      </div>
    </section>
  );
};