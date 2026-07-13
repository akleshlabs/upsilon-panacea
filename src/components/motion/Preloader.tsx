"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Zentry-style "Dimensional Iris" Preloader.
 * Uses a state machine to orchestrate a multi-stage cinematic sequence:
 * 1. Materialize (Text focuses in from blur)
 * 2. Tension (Holds at 99% to build anticipation)
 * 3. Impact (Micro-glitch chromatic aberration flash)
 * 4. Portal Open (Iris wipe reveals the site)
 */
export function Preloader() {
  // State machine to control the exact phase of the preloader
  const [status, setStatus] = useState<'loading' | 'tension' | 'exiting' | 'done'>('loading');
  const [progress, setProgress] = useState(0);

  // ─── Phase 1: Loading (0% to 99%) ───
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 99) {
          clearInterval(interval);
          // Trigger the tension phase immediately after hitting 99
          setTimeout(() => setStatus('tension'), 100);
          return 99;
        }
        // Organic stutter: jumps by 5-15% for a mechanical feel
        return prev + Math.floor(Math.random() * 10) + 5; 
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // ─── Phase 2 & 3: Tension (Hold) and Exiting (Wipe) ───
  useEffect(() => {
    if (status === 'tension') {
      // Hold the tension for 600ms, then trigger the violent exit
      const timeout = setTimeout(() => setStatus('exiting'), 600);
      return () => clearTimeout(timeout);
    }
    
    if (status === 'exiting') {
      // After the 1.2s exit animation finishes, unmount the component
      const timeout = setTimeout(() => setStatus('done'), 1200);
      return () => clearTimeout(timeout);
    }
  }, [status]);

  // If done, render nothing
  if (status === 'done') return null;

  // Calculate text blur based on progress (0 to 80 maps to 20px blur to 0px blur)
  const textBlur = Math.max(0, 20 - (progress / 80) * 20);
  const textOpacity = Math.min(1, progress / 50);

  return (
    <motion.div
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-black overflow-hidden"
      // The Zentry Iris Wipe: Shrinks the black void into the center
      initial={{ clipPath: "circle(150vmax at 50% 50%)" }}
      animate={
        status === 'exiting' 
          ? { clipPath: "circle(0% at 50% 50%)" } 
          : { clipPath: "circle(150vmax at 50% 50%)" }
      }
      transition={{ 
        duration: status === 'exiting' ? 1.2 : 0, 
        ease: [0.76, 0, 0.24, 1] // Aggressive ease-out-expo
      }}
    >
      {/* ─── Center Typography ─── */}
      <div className="relative flex flex-col items-center">
        <motion.h1 
          className="text-[14vw] font-black uppercase text-white leading-[0.85] text-center"
          style={{ letterSpacing: '-0.05em' }} // Ultra-tight tracking
          animate={{
            // Materialize effect: blur and opacity tied to the progress counter
            filter: `blur(${textBlur}px)`,
            opacity: textOpacity,
            // Suck-in effect: shrinks slightly as the portal opens
            scale: status === 'exiting' ? 0.85 : 1,
          }}
          transition={{
            filter: { duration: 0.2 },
            scale: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <span className="block">UPSILON</span>
          <span className="block">PANACEA</span>
        </motion.h1>
        
        {/* ─── Chromatic Aberration / Glitch Flash ─── */}
        {/* Only renders for a fraction of a second exactly when the exit starts */}
        {status === 'exiting' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.15, times: [0, 0.5, 1] }}
          >
            <h1 
              className="text-[14vw] font-black uppercase leading-[0.85] text-center absolute"
              style={{ 
                letterSpacing: '-0.05em',
                color: 'transparent',
                textShadow: '3px 0 #ff0000, -3px 0 #00ffff', // RGB split
                mixBlendMode: 'screen'
              }}
            >
              <span className="block">UPSILON</span>
              <span className="block">PANACEA</span>
            </h1>
          </motion.div>
        )}
      </div>

      {/* ─── Technical Counter (Bottom Right) ─── */}
      <div className="absolute bottom-8 right-8 font-mono text-xs text-white/50 tracking-widest">
        {status === 'exiting' ? '100' : String(Math.floor(progress)).padStart(2, '0')}
      </div>
      
      {/* ─── Subtle Technical Label (Bottom Left) ─── */}
      <div className="absolute bottom-8 left-8 font-mono text-[10px] text-white/20 tracking-widest uppercase">
        System Boot
      </div>
    </motion.div>
  );
}