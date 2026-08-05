"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Strictly disable on touch devices to prevent ghost cursors and save battery
    if (window.matchMedia("(hover: none)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // gsap.quickTo is the most performant way to track mouse coordinates.
    // It bypasses standard React state updates, preventing re-renders and ensuring 60fps+.
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power2" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power2" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseDown = () => gsap.to(cursor, { scale: 0.6, duration: 0.2 });
    const handleMouseUp = () => gsap.to(cursor, { scale: 1, duration: 0.2 });

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Hide native cursor globally when this component is active
    document.body.style.cursor = "none";
    // Ensure all interactive elements also hide the native cursor
    const style = document.createElement("style");
    style.innerHTML = `*, *::before, *::after { cursor: none !important; }`;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "auto";
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      // Kept left-0 top-0 for accurate top-left tip alignment
      className="pointer-events-none fixed left-0 top-0 z-9999 size-12 mix-blend-difference md:block"
      aria-hidden="true"
    >
      <svg
        xmlns="http://w3.org"
        viewBox="0 0 24 24"
        className="h-full w-full fill-white stroke-black stroke-1"
      >
        {/* Tailless cursor wedge shape */}
        <path d="M4 2V18L9.5 13.5L16.5 13.5L4 2Z" />
      </svg>
    </div>
  );
}