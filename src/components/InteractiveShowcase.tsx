import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Heart, Check } from 'lucide-react';
import { CoffeeItem } from '../data/coffeeData';

gsap.registerPlugin(ScrollTrigger);

const VOID = '#000000';
const COPPER = '#C88A4B';
const STEAM = '#F0EAE1';
const SMOKE = '#9A938A';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  numericPrice: number;
  image: string;
  category: 'espresso' | 'milk' | 'cold' | 'beans';
}

const items: MenuItem[] = [
  {
    id: 'americano-showcase',
    name: 'Americano',
    description: '100% natural Arabica, 30ml shot over water',
    price: '$2.50',
    numericPrice: 2.50,
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80',
    category: 'espresso',
  },
  {
    id: 'cappuccino-showcase',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and foam',
    price: '$2.50',
    numericPrice: 2.50,
    image: '/cafe_latte_doodle.jpg',
    category: 'milk',
  },
  {
    id: 'latte-showcase',
    name: 'Latte Grand',
    description: 'Velvet micro-foam over a double ristretto pull',
    price: '$3.50',
    numericPrice: 3.50,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    category: 'milk',
  },
];

interface InteractiveShowcaseProps {
  onAddToCart?: (item: CoffeeItem) => void;
}

// Individual card — owns cursor-tilt and interactive Cart/Heart actions
const MenuCard: React.FC<{ item: MenuItem; onAddToCart?: (item: CoffeeItem) => void }> = ({
  item,
  onAddToCart,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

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

  const handleCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart({
        id: item.id,
        name: item.name,
        category: item.category,
        price: item.numericPrice,
        rating: 4.9,
        reviewsCount: 120,
        description: item.description,
        shortDesc: 'Artisanal Selection',
        origin: 'Single-Origin Ethiopian Arabica',
        roastLevel: 'Medium Roast',
        notes: ['Rich Crema', 'Velvet Foam'],
        image: item.image,
        topDownImage: item.image,
        calories: '110 kcal',
        volume: '280 ml',
      });
    }
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1400);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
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
      className="rounded-2xl p-5 flex flex-col gap-4 will-change-transform border border-[#C88A4B]/30 shadow-xl relative group"
    >
      <div className="rounded-xl overflow-hidden aspect-square" style={{ backgroundColor: VOID }}>
        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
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
          {/* Add to Cart Button */}
          <motion.button
            whileTap={{ scale: 0.82 }}
            onClick={handleCartClick}
            title="Add to order"
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer ${
              addedSuccess
                ? 'bg-emerald-600 border-emerald-400 text-white'
                : 'hover:bg-[#C88A4B] hover:border-[#E5B880] text-[#F0EAE1]'
            }`}
            style={!addedSuccess ? { borderColor: `${STEAM}26`, color: STEAM } : {}}
          >
            {addedSuccess ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
          </motion.button>

          {/* Favorite Heart Button */}
          <motion.button
            whileTap={{ scale: 0.82 }}
            onClick={handleFavoriteClick}
            title={isLiked ? 'Remove favorite' : 'Add to favorites'}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer ${
              isLiked
                ? 'bg-rose-500/20 border-rose-500 text-rose-500'
                : 'hover:bg-[#F0EAE1]/10 text-[#9A938A]'
            }`}
            style={!isLiked ? { borderColor: `${STEAM}26` } : {}}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </motion.button>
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

export const InteractiveShowcase: React.FC<InteractiveShowcaseProps> = ({ onAddToCart }) => {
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
            <MenuCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};
