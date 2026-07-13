// src/components/motion/KineticText.tsx
"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Distorts text (skews it) based on the velocity of the scroll.
 * Creates a "liquid" or "heavy" feeling when scrolling fast.
 */
export function KineticText({ children, className }: KineticTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useMotionValue(0);
  
  // Map scroll velocity to a skew angle. 
  // Scrolling down fast = skews right. Scrolling up fast = skews left.
  const skewX = useTransform(scrollVelocity, [-2000, 2000], [-8, 8]);
  const scaleX = useTransform(scrollVelocity, [-2000, 2000], [0.95, 1.05]);

  useEffect(() => {
    let prevY = scrollY.get();
    
    // Calculate velocity on every scroll frame
    const updateVelocity = () => {
      const currentY = scrollY.get();
      const delta = currentY - prevY;
      scrollVelocity.set(delta);
      prevY = currentY;
    };
    
    const unsubscribe = scrollY.on("change", updateVelocity);
    return () => unsubscribe();
  }, [scrollY, scrollVelocity]);

  return (
    <motion.div
      ref={ref}
      className={cn("origin-center will-change-transform", className)}
      style={{ skewX, scaleX }}
    >
      {children}
    </motion.div>
  );
}