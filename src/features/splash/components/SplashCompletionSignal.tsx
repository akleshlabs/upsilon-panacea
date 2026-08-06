'use client';

import { useEffect } from 'react';
import { completeSplash } from '@/lib/utils/splashComplete';

/*
  Rendered in place of the Splash when the session cookie tells the server
  the splash was already served this session. Signals completion
  immediately so downstream entrance choreography (Hero) never waits on
  an overlay that did not mount.
*/
export function SplashCompletionSignal() {
  useEffect(() => {
    completeSplash();
  }, []);

  return null;
}