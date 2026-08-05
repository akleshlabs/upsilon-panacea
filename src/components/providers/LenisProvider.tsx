"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

interface LenisProviderProps {
  children: ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  useEffect(() => {
    // Initialize Lenis with physics tuned for a premium, weighted feel
    const lenis = new Lenis({
      duration: 1.2, // Smooth scroll duration in seconds
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Damped exponential easing
      touchMultiplier: 2, // Amplify touch scroll speed on mobile
    });

    // Bind Lenis to the browser's requestAnimationFrame for 60fps+ sync
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}