/*
  Deterministic splash completion signal shared by Splash and Hero.

  A fire-and-forget DOM event can be missed when the listener mounts
  after the event fires, which happens on session-skipped splash loads.
  That stranded the Hero entrance behind its hidden initial states.
  The module-level flag guarantees late subscribers detect completion
  instantly, regardless of hydration or mount ordering.
*/

const EVENT_NAME = 'upsilon:splash-complete';

let completed = false;

export function completeSplash(): void {
  if (completed) return;
  completed = true;
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function onSplashComplete(callback: () => void): () => void {
  if (completed) {
    callback();
    return () => {};
  }
  window.addEventListener(EVENT_NAME, callback, { once: true });
  return () => window.removeEventListener(EVENT_NAME, callback);
}