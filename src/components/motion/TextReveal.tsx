"use client";

import { useRef, type ElementType } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: string;
  className?: string;
  /** The HTML tag to render (h1, h2, p, etc.) */
  as?: ElementType;
  /** Base delay before the animation starts (in seconds) */
  delay?: number;
}

/**
 * Creates a cinematic, word-by-word mask reveal effect.
 * 
 * How it works:
 * 1. Splits the text string into an array of words.
 * 2. Wraps each word in a span with `overflow-hidden` (the invisible mask).
 * 3. Animates the inner word from `y: 100%` (hidden below the mask) to `y: 0%`.
 * 4. Uses staggered delays so the words cascade in sequentially.
 */
export function TextReveal({ 
  children, 
  className, 
  as: Component = "p", 
  delay = 0 
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  
  // Trigger animation when the element enters the viewport
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Split text into words, preserving original spacing
  const words = children.split(" ");

  return (
    <Component ref={ref} className={cn(className)}>
      {words.map((word, index) => (
        // The "Mask": overflow-hidden clips the inner motion span
        <span key={index} className="overflow-hidden inline-block align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            animate={isInView ? { y: "0%" } : { y: "100%" }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1], // Premium ease-out
              delay: delay + index * 0.04, // Stagger each word by 40ms
            }}
          >
            {word}
            {/* Add a non-breaking space after each word to preserve natural text spacing */}
            {index < words.length - 1 && "\u00A0"}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}