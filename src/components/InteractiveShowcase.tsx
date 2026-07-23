import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Palette tokens matching site wide theme
const VOID = '#000000';
const COPPER = '#C88A4B';
const STEAM = '#F0EAE1';
const SMOKE = '#9A938A';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

const items: MenuItem[] = [
  {
    id: 'americano',
    name: 'Americano',
    description: '100% natural Arabica, 30ml shot over water',
    price: '$2.50',
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and foam',
    price: '$2.50',
    image: '/cafe_latte_doodle.jpg',
  },
  {
    id: 'latte',
    name: 'Latte Grand',
    description: 'Velvet micro-foam over a double ristretto pull',
    price: '$3.50',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
  },
];

// Individual card — owns its own cursor-tilt tracking so each card
// responds only to hovers on itself, not the whole row.
const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const lift = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(py * -14);
    lift.set(-6);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    lift.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      data-menu-card
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        y: lift,
        transformPerspective: 800,
        backgroundColor: '#000000',
        border: `1px solid ${STEAM}14`,
      }}
      className="rounded-2xl p-5 flex flex-col gap-4 will-change-transform border border-[#C88A4B]/30 shadow-xl"
    >
      <div className="rounded-xl overflow-hidden aspect-square" style={{ backgroundColor: VOID }}>
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-display font-semibold" style={{ color: STEAM }}>
          {item.name}
        </h3>
        <p className="text-sm leading-snug" style={{ color: SMOKE }}>
          {item.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer hover:bg-[#C88A4B]/20"
            style={{ borderColor: `${STEAM}26`, color: STEAM }}
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
          <button
            className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer hover:bg-[#C88A4B]/20"
            style={{ borderColor: `${STEAM}26`, color: STEAM }}
          >
            <Heart className="w-4 h-4" />
          </button>
        </div>
        <span
          className="text-sm font-mono font-semibold px-3 py-1.5 rounded-full"
          style={{ backgroundColor: COPPER, color: STEAM }}
        >
          {item.price}
        </span>
      </div>
    </motion.div>
  );
};

export const InteractiveShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading settles first.
      gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );

      // Cards stagger up one after another once the heading has cleared.
      gsap.fromTo(
        '[data-menu-card]',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.25,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-black" style={{ backgroundColor: VOID }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <h2
          ref={headingRef}
          className="font-display text-3xl sm:text-4xl font-bold mb-12 text-center"
          style={{ color: STEAM }}
        >
          This Week's <span style={{ color: COPPER }}>Pours</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
