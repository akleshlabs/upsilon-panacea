'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import type { CursorMode } from './Cursor.types';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], label, summary';
const NATIVE_INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]), textarea, select';

/* 
  Context-aware color palettes. 
  Default: Orange on dark backgrounds.
  Invert: Black on orange backgrounds, with white text for max contrast.
*/
const PALETTES = {
  default: {
    solid: 'oklch(0.72 0.19 45)',
    soft: 'oklch(0.72 0.19 45 / 0.12)',
    text: '#000000',
  },
  invert: {
    solid: '#000000',
    soft: 'rgba(0, 0, 0, 0.15)',
    text: '#FFFFFF',
  },
} as const;

type CursorTheme = keyof typeof PALETTES;

function resolveTarget(target: EventTarget | null): { 
  mode: CursorMode; 
  label: string; 
  theme: CursorTheme 
} {
  const element = target instanceof Element ? target : null;
  if (!element) return { mode: 'dot', label: '', theme: 'default' };

  // Check for theme inversion up the DOM tree
  const themed = element.closest('[data-cursor-theme]');
  const theme = (themed?.getAttribute('data-cursor-theme') as CursorTheme) || 'default';

  const labeled = element.closest('[data-cursor]');
  if (labeled) {
    return { mode: 'label', label: labeled.getAttribute('data-cursor') ?? '', theme };
  }

  if (element.closest(NATIVE_INPUT_SELECTOR)) {
    return { mode: 'dot', label: '', theme };
  }

  if (element.closest(INTERACTIVE_SELECTOR)) {
    return { mode: 'link', label: '', theme };
  }

  return { mode: 'dot', label: '', theme };
}

const subscribe = (callback: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const finePointer = window.matchMedia('(pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  finePointer.addEventListener('change', callback);
  reducedMotion.addEventListener('change', callback);

  return () => {
    finePointer.removeEventListener('change', callback);
    reducedMotion.removeEventListener('change', callback);
  };
};

const getSnapshot = () => {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
};

const getServerSnapshot = () => false;

export function Cursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [mode, setMode] = useState<CursorMode>('hidden');
  const [label, setLabel] = useState('');
  const [theme, setTheme] = useState<CursorTheme>('default');
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (enabled) {
      document.documentElement.classList.add('custom-cursor-on');
    } else {
      document.documentElement.classList.remove('custom-cursor-on');
    }
    return () => {
      document.documentElement.classList.remove('custom-cursor-on');
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setMode((previous) => (previous === 'hidden' ? 'dot' : previous));
    };

    const onOver = (event: MouseEvent) => {
      const next = resolveTarget(event.target);
      setMode(next.mode);
      setLabel(next.label);
      setTheme(next.theme); // Apply the detected theme
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onDocumentLeave = () => setMode('hidden');
    const onDocumentEnter = () => setMode('dot');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onDocumentLeave);
    document.documentElement.addEventListener('mouseenter', onDocumentEnter);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onDocumentLeave);
      document.documentElement.removeEventListener('mouseenter', onDocumentEnter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isLabel = mode === 'label';
  const size = mode === 'dot' ? 12 : 44;
  const colors = PALETTES[theme]; // Active palette based on hover context

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[300]"
      style={{ x: springX, y: springY }}
      animate={{ opacity: mode === 'hidden' ? 0 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
        style={{ borderStyle: 'solid', borderColor: colors.solid }}
        animate={{
          width: isLabel ? 'auto' : size,
          height: size,
          backgroundColor: isLabel ? colors.solid : mode === 'link' ? colors.soft : colors.solid,
          borderWidth: mode === 'link' ? 2 : 0,
          scale: pressed ? 0.82 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      >
        <AnimatePresence>
          {isLabel && label ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
              className="label-micro whitespace-nowrap px-5"
              style={{ color: colors.text }}
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}