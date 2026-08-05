"use client";

import dynamic from "next/dynamic";

// Dynamically import the CustomCursor with SSR disabled.
// This ensures the canvas/cursor logic only runs in the browser, 
// preventing hydration mismatches and keeping the initial server payload light.
const CustomCursor = dynamic(
  () => import("@/components/ui/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);

export function CursorWrapper() {
  return <CustomCursor />;
}