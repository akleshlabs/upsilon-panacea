"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Initializes Lenis for smooth, inertial scrolling.
 * 
 * Crucial: It runs a requestAnimationFrame loop to update Lenis,
 * which in turn updates the DOM scroll position. Motion's useScroll
 * automatically picks up these DOM updates, keeping parallax and 
 * horizontal scroll effects perfectly synced.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with premium easing parameters
    const lenis = new Lenis({
      duration: 1.2, // How long the "glide" lasts (higher = smoother/longer)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom exponential ease-out
      smoothWheel: true,
      touchMultiplier: 1.5, // Makes mobile touch scrolling feel snappier
    });

    lenisRef.current = lenis;

    // The core loop: updates Lenis on every frame
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    const rafId = requestAnimationFrame(raf);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}