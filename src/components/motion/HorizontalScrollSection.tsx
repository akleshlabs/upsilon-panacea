"use client";

import { useRef, useState, useLayoutEffect, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface HorizontalScrollSectionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Creates a pinned horizontal scroll section.
 * 
 * How it works:
 * 1. The outer container is given a massive height (calculated dynamically based on the inner track's width).
 *    This provides the "runway" for the vertical scroll.
 * 2. The inner wrapper is `sticky`, pinning it to the viewport.
 * 3. `useScroll` tracks the vertical progress of the outer container.
 * 4. `useTransform` maps that vertical progress (0 to 1) to a horizontal `translateX`.
 */
export function HorizontalScrollSection({ children, className }: HorizontalScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  
  // State to hold the calculated horizontal distance
  const [scrollDistance, setScrollDistance] = useState(0);

  // Calculate the exact width of the inner track and the window
  useLayoutEffect(() => {
    const calculateDistance = () => {
      if (trackRef.current) {
        // The distance we need to scroll is the total width of the track minus the viewport width
        const trackWidth = trackRef.current.scrollWidth;
        const windowWidth = window.innerWidth;
        setScrollDistance(trackWidth - windowWidth);
      }
    };

    calculateDistance();
    window.addEventListener("resize", calculateDistance);
    return () => window.removeEventListener("resize", calculateDistance);
  }, []);

  // Track vertical scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map vertical progress (0 to 1) to horizontal translation (0 to -scrollDistance)
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  // Calculate the height needed for the outer container to allow enough vertical scroll
  // We want the vertical scroll distance to roughly match the horizontal scroll distance
  const containerHeight = scrollDistance > 0 ? `${scrollDistance + window.innerHeight}px` : "300vh";

  return (
    <section 
      ref={containerRef} 
      className="relative"
      style={{ height: containerHeight }}
    >
      {/* Sticky wrapper pins the content to the viewport while the outer section scrolls */}
      <div className="sticky top-0 flex h-screen w-full overflow-hidden">
        <motion.div 
          ref={trackRef}
          style={{ x }}
          className={cn("flex h-full items-center will-change-transform", className)}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}