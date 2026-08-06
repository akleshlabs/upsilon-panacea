import { cookies } from 'next/headers';
import { Splash } from './Splash';
import { SPLASH_COOKIE_NAME, SPLASH_COOKIE_VALUE } from '@/lib/utils/splashCookie';
import { SplashCompletionSignal } from './SplashCompletionSignal';

/*
  Server-side splash decision gate.
  Reads the session cookie so returning visitors never receive the splash
  markup in the HTML at all, which is what eliminates the refresh flash.
  First-time visitors receive the full hydration-masking overlay.
  When skipped, a lightweight signal component keeps the Hero entrance
  choreography unblocked.
*/
export async function SplashGate() {
  const cookieStore = await cookies();
  const seen = cookieStore.get(SPLASH_COOKIE_NAME)?.value === SPLASH_COOKIE_VALUE;

  if (seen) {
    return <SplashCompletionSignal />;
  }

  return <Splash />;
}