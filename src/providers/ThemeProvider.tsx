import type { ReactNode } from 'react';

/*
  Phase A responsibility: host the global faux-3D tracking wrapper
  (FRONTEND_DIRECTIVE.md 3.1: perspective 1200px, origin 50% 50%).
  Phase B extends this provider with the Zustand store handle and the Lenis rig.
*/
export function ThemeProvider({ children }: { children: ReactNode }) {
  return <div className="perspective-wrapper">{children}</div>;
}