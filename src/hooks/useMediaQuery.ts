"use client";

import { useSyncExternalStore, useCallback  } from "react";

/**
 * Reactive hook that listens to a CSS media query.
 * Used to disable or reduce heavy 3D animations on mobile devices
 * to preserve battery life and maintain 60fps.
 * 
 * @param query - A standard CSS media query string (e.g., "(min-width: 768px)")
 * @returns boolean - true if the query matches, false otherwise
 */
export function useMediaQuery(query: string): boolean {
  // 1. Subscribe function: Attaches the event listener and returns a cleanup function.
  // We use useCallback to memoize it based on the query string.
  const subscribe = useCallback(
    (callback: () => void) => {
      const mediaQueryList = window.matchMedia(query);
      mediaQueryList.addEventListener("change", callback);
      
      // Cleanup: remove listener when the component unmounts or query changes
      return () => mediaQueryList.removeEventListener("change", callback);
    },
    [query]
  );

  // 2. getSnapshot: Returns the current value of the external store.
  const getSnapshot = useCallback(() => {
    return window.matchMedia(query).matches;
  }, [query]);

  // 3. getServerSnapshot: Fallback value used during SSR (where window is undefined).
  // We default to false (mobile view) to prevent hydration mismatches.
  const getServerSnapshot = useCallback(() => false, []);

  // useSyncExternalStore handles the subscription, state updates, and SSR seamlessly.
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}