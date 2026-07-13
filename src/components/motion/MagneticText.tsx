"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface MagneticTextProps {
  children: React.ReactNode;
  className?: string;
  /** How strongly the text pulls toward the mouse (0.1 to 0.5 is usually best) */
  intensity?: number;
  /** Spring physics configuration */
  springConfig?: { stiffness: number; damping: number; mass: number };
}

export function MagneticText({ 
  children, 
  className, 
  intensity = 0.3, 
  springConfig = { stiffness: 150, damping: 20, mass: 0.8 } 
}: MagneticTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Apply spring physics for that premium, weighty feel
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    // Calculate the center of the element
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate distance from center to mouse
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Apply intensity multiplier
    x.set(distanceX * intensity);
    y.set(distanceY * intensity);
  };

  const handleMouseLeave = () => {
    // Spring back to origin
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}