'use client';

import { useEffect, useRef, useState } from 'react';
import { completeSplash } from '@/lib/utils/splashComplete';
import { buildSplashCookie } from '@/lib/utils/splashCookie';

/*
  First-visit hydration-masking overlay.

  The render decision is made server-side by SplashGate, so this component
  only ever mounts when the session cookie is absent. It stamps the cookie
  on mount, plays the exit animation, broadcasts completion, and unmounts
  completely per SKILL.md section 3.
*/
export function Splash() {
  const [gone, setGone] = useState(false);
  const doneRef = useRef(false);

  const complete = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    completeSplash();
    setGone(true);
  };

  useEffect(() => {
    /* Stamp the session cookie immediately so even a mid-animation
       refresh skips the splash on the next request. */
    try {
      document.cookie = buildSplashCookie();
    } catch {
      /* Cookie unavailable. The splash will replay on refresh. Non-fatal. */
    }

    /* Safety net in case the animationend event never fires. */
    const fallback = window.setTimeout(complete, 4200);
    return () => window.clearTimeout(fallback);
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className="splash pointer-events-none fixed inset-0 z-[100] bg-black"
      onAnimationEnd={(event) => {
        if (event.animationName === 'splash-exit') complete();
      }}
    >
      <div className="absolute inset-x-0 top-0 grid h-screen place-items-center">
        <div className="flex flex-col items-center gap-5">
          <span aria-hidden="true" className="inline-block size-3 bg-brand" />
          <p className="label-micro text-white/70">ORCHESTRATING CHOICE &amp; REMEDY...</p>
          <span className="splash-bar block h-px w-44 bg-brand" />
        </div>
      </div>
    </div>
  );
}