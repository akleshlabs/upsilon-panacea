"use client";

import { useMotionValue, useSpring } from "motion/react";

/**
 * Returns spring-smoothed, normalized mouse position values.
 * Values range from -1 to 1, where (0, 0) is the center of the viewport.
 * 
 * We use useSpring to interpolate raw mouse events into buttery smooth values,
 * preventing jittery 3D rotations.
 * 
 * @param stiffness - Spring stiffness (higher = snappier, default: 150)
 * @param damping - Spring damping (higher = less bouncy, default: 20)
 */
export function useMousePosition(stiffness = 150, damping = 20) {
  // Raw motion values that update instantly on mouse move
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Spring-smoothed values that ease toward the raw values
  const smoothX = useSpring(rawX, { stiffness, damping });
  const smoothY = useSpring(rawY, { stiffness, damping });

  /**
   * Call this in an onMouseMove handler on the target element.
   * It normalizes the mouse position relative to the element's center.
   */
  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    // Calculate center of the element
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Normalize to -1 (left/top edge) to 1 (right/bottom edge)
    const normalizedX = (event.clientX - centerX) / (rect.width / 2);
    const normalizedY = (event.clientY - centerY) / (rect.height / 2);

    rawX.set(normalizedX);
    rawY.set(normalizedY);
  };

  /**
   * Call this in an onMouseLeave handler to smoothly return to center.
   */
  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { smoothX, smoothY, handleMouseMove, handleMouseLeave };
}