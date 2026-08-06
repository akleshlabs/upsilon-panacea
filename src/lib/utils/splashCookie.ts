/*
  Splash session cookie constants shared between the server gate (read)
  and the client splash (write).

  No maxAge: this is a true session cookie, cleared when the browser
  session ends, matching the original sessionStorage semantics.
*/
export const SPLASH_COOKIE_NAME = 'upsilon_splash_seen';
export const SPLASH_COOKIE_VALUE = '1';

export function buildSplashCookie(): string {
  return `${SPLASH_COOKIE_NAME}=${SPLASH_COOKIE_VALUE}; path=/; SameSite=Lax`;
}