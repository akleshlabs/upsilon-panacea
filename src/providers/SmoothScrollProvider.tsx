'use client';

import { useEffect, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/*
  DESIGN.md 4.1: global Lenis inertia engine.
  SKILL.md dial 1: GSAP_CAMERA_SMOOTHNESS 8, heavy cinematic scrubbing.
  High-inertia dampening curve per DESIGN.md 4.1 physics spec.
  Reduced-motion users keep native scrolling with no engine attached.
*/
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (query.matches) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    /* Lenis <-> ScrollTrigger sync loop */
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    /* Anchor links (header icon matrix, footer index) route through Lenis */
    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.6 });
    };
    document.addEventListener('click', onAnchorClick);

    /* Recalibrate trigger positions after full asset load */
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    const onReducedChange = (event: MediaQueryListEvent) => {
      if (event.matches) lenis.destroy();
    };
    query.addEventListener('change', onReducedChange);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('load', onLoad);
      query.removeEventListener('change', onReducedChange);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}