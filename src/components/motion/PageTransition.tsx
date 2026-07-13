"use client";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { type ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Wraps the page content to provide seamless, cinematic route transitions.
 * 
 * How it works:
 * 1. usePathname() tracks the current URL.
 * 2. AnimatePresence watches for the 'key' (pathname) to change.
 * 3. When the route changes, the old page animates out (exit) while 
 *    the new page animates in (initial -> animate).
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ 
          opacity: 0, 
          y: 30, 
          filter: "blur(12px)" 
        }}
        animate={{ 
          opacity: 1, 
          y: 0, 
          filter: "blur(0px)" 
        }}
        exit={{ 
          opacity: 0, 
          y: -30, 
          filter: "blur(12px)" 
        }}
        transition={{ 
          duration: 0.5, 
          // Custom cubic-bezier for that premium, snappy-but-smooth "Zentry" ease
          ease: [0.22, 1, 0.36, 1], 
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}