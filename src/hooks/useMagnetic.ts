'use client';

import { useRef, type MouseEvent } from 'react';
import { useMotionValue, useSpring } from 'motion/react';

/*
  Global magnetic pull hook (DESIGN.md 4.3 tactile gesture layer).
  Returns a tuple to satisfy the React Compiler, which forbids
  property access (e.g. `magnet.ref`) on hook return objects during render.
*/
export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 14, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 160, damping: 14, mass: 0.2 });

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return [ref, springX, springY, onMouseMove, onMouseLeave] as const;
}