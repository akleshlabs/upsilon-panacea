"use client";

import { type ReactNode } from "react";
import { motion, useTransform } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  /** Maximum rotation angle in degrees (default: 12) */
  maxRotation?: number;
  /** Enable or disable the 3D glare/highlight overlay */
  showGlare?: boolean;
}

/**
 * A card component that creates a "fake WebGL" 3D tilt effect.
 * 
 * How it works:
 * 1. Tracks mouse position relative to the card center using useMousePosition.
 * 2. Maps normalized mouse coordinates (-1 to 1) to CSS rotateX/rotateY angles.
 * 3. Applies CSS perspective on the parent and preserve-3d on the card.
 * 4. Adds a dynamic radial gradient "glare" that follows the mouse.
 * 
 * On mobile (viewport < 768px), the tilt is disabled to save battery,
 * but the card retains its glassmorphism styling.
 */
export function TiltCard3D({
  children,
  className,
  maxRotation = 12,
  showGlare = true,
}: TiltCard3DProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { smoothX, smoothY, handleMouseMove, handleMouseLeave } = useMousePosition(200, 25);

  // Map normalized mouse X (-1 to 1) to rotateY angle
  // Moving mouse right (positive X) rotates card clockwise on Y axis
  const rotateY = useTransform(smoothX, [-1, 1], [-maxRotation, maxRotation]);
  
  // Map normalized mouse Y (-1 to 1) to rotateX angle
  // Note: rotateX is inverted because moving mouse down should tilt the top of the card away
  const rotateX = useTransform(smoothY, [-1, 1], [maxRotation, -maxRotation]);

  // Map mouse position to a glare highlight position (0% to 100%)
  const glareX = useTransform(smoothX, [-1, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [-1, 1], ["0%", "100%"]);

  // We combine glareX and glareY into a CSS radial-gradient string.
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.15) 0%, transparent 60%)`
  );

  return (
    <div
      className="perspective-container"
      onMouseMove={isDesktop ? handleMouseMove : undefined}
      onMouseLeave={isDesktop ? handleMouseLeave : undefined}
    >
      <motion.div
        className={cn(
          "relative preserve-3d rounded-2xl overflow-hidden",
          "transition-shadow duration-300",
          className
        )}
        style={
          isDesktop
            ? {
                rotateX,
                rotateY,
                // GPU-accelerated: only animating transform
                willChange: "transform",
              }
            : undefined
        }
        // Subtle scale on hover for depth
        whileHover={isDesktop ? { scale: 1.02 } : undefined}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {children}

        {/* Dynamic glare overlay that follows the mouse cursor */}
        {showGlare && isDesktop && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: glareBackground,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}