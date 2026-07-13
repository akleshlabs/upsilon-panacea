"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
  /** Delay before animation starts (in seconds) */
  delay?: number;
  /** Direction the element slides in from */
  direction?: "up" | "down" | "left" | "right";
  /** Distance the element travels during animation (in pixels) */
  distance?: number;
}

/**
 * Wrapper that fades and slides children into view when they enter the viewport.
 * Uses motion's useInView hook for performant Intersection Observer-based triggering.
 * 
 * The animation only fires once (once: true) to avoid distracting re-animations on scroll back.
 */
export function FadeInSection({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 40,
}: FadeInSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // useInView returns true when the ref element enters the viewport
  // margin: "-100px" triggers the animation slightly before the element is fully visible
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Map direction to initial transform offsets
  const directionOffset = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      className={cn("will-change-transform", className)}
      initial={{
        opacity: 0,
        ...directionOffset[direction],
      }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...directionOffset[direction] }
      }
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // Custom cubic-bezier for premium easing
      }}
    >
      {children}
    </motion.div>
  );
}