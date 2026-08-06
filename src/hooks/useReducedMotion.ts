'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

/*
  External store subscription for window.matchMedia.
  Defined outside the component so the reference is stable across renders,
  satisfying the React Compiler and preventing unnecessary re-subscriptions.
*/
const subscribe = (callback: () => void) => {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
};

const getSnapshot = () => window.matchMedia(QUERY).matches;

/* SSR fallback: assumes motion is enabled on the server, 
   which hydrates safely into the true client state. */
const getServerSnapshot = () => false;

/*
  Global prefers-reduced-motion detector (FRONTEND_DIRECTIVE.md global hooks tree).
  
  Replaces the legacy useEffect + useState pattern which triggers
  "Calling setState synchronously within an effect" warnings in React 19.
  useSyncExternalStore is the canonical API for bridging external 
  browser systems into React state without tearing or cascading renders.
*/
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}