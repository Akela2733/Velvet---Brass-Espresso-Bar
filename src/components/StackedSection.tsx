import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface StackedSectionProps {
  children: React.ReactNode;
  zIndex: number;
  id?: string;
}

export const StackedSection: React.FC<StackedSectionProps> = ({ children, zIndex, id }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 22 });

  // Scale & Brightness transition as section stacks over previous section
  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(smoothProgress, [0, 1], [0.6, 1]);
  const y = useTransform(smoothProgress, [0, 1], [80, 0]);

  return (
    <div
      ref={containerRef}
      id={id}
      style={{ zIndex }}
      className="sticky top-0 min-h-screen bg-[#000000] shadow-[0_-25px_50px_rgba(0,0,0,0.9)] transition-shadow duration-500 border-t border-[#C88A4B]/20 overflow-hidden"
    >
      <motion.div style={{ scale, opacity, y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
};
