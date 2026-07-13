"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  /** 
   * Scroll speed multiplier. 
   * - Positive values: element moves slower than scroll (appears further away)
   * - Negative values: element moves faster than scroll (appears closer)
   * - 0: element stays fixed relative to scroll
   * Default: 0.5
   */
  speed?: number;
  /** Direction of parallax movement */
  axis?: "y" | "x";
}

/**
 * Creates a parallax depth effect by translating the child element
 * at a different rate than the page scroll.
 * 
 * How it works:
 * 1. useScroll tracks the scroll progress of the element relative to the viewport.
 * 2. useTransform maps that progress (0 to 1) to a pixel offset.
 * 3. The speed multiplier controls how dramatically the element moves.
 * 
 * On mobile, the parallax distance is halved to prevent jank and battery drain.
 */
export function ParallaxLayer({
  children,
  className,
  speed = 0.5,
  axis = "y",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Track scroll progress for this specific element
  // offset: ["start end", "end start"] means tracking starts when the element
  // enters the bottom of the viewport and ends when it leaves the top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Calculate the maximum pixel offset based on speed and viewport
  // Desktop gets full effect, mobile gets 50% reduction
  const maxOffset = isDesktop ? speed * 100 : speed * 50;

  // Map scroll progress (0 to 1) to pixel translation
  const y = useTransform(scrollYProgress, [0, 1], [maxOffset, -maxOffset]);
  const x = useTransform(scrollYProgress, [0, 1], [maxOffset, -maxOffset]);

  return (
    <motion.div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{
        y: axis === "y" ? y : undefined,
        x: axis === "x" ? x : undefined,
      }}
    >
      {children}
    </motion.div>
  );
}