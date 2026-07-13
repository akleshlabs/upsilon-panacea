"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

// ─── Shard Configuration ───
interface ShardConfig {
  id: string;
  position: string; // Tailwind position classes
  size: string;     // Tailwind size classes
  depth: number;    // Z-depth multiplier for parallax (higher = moves more)
  cssBlur: number;  // Static CSS blur for Depth of Field
  baseRotation: { x: number; y: number; z: number };
  driftRange: { x: number; y: number; rotX: number; rotY: number };
}

const SHARDS: ShardConfig[] = [
  {
    id: "shard-1",
    position: "top-[5%] left-[-5%]",
    size: "w-[45vw] h-[65vh]",
    depth: 1.5, // Furthest back, moves most with mouse
    cssBlur: 16, // Heaviest blur (Depth of Field)
    baseRotation: { x: 15, y: -20, z: 0 },
    driftRange: { x: 20, y: -15, rotX: 4, rotY: -6 },
  },
  {
    id: "shard-2",
    position: "bottom-[-10%] right-[-5%]",
    size: "w-[35vw] h-[50vh]",
    depth: 1.0,
    cssBlur: 8,
    baseRotation: { x: -10, y: 15, z: 5 },
    driftRange: { x: -15, y: 20, rotX: -5, rotY: 8 },
  },
  {
    id: "shard-3",
    position: "top-[30%] right-[15%]",
    size: "w-[25vw] h-[35vh]",
    depth: 0.5, // Closest to camera, moves least
    cssBlur: 2,
    baseRotation: { x: 5, y: -10, z: -5 },
    driftRange: { x: 10, y: 10, rotX: 3, rotY: -3 },
  },
];

// ─── Individual Glass Shard Component ───
function GlassShard({ 
  config, 
  mouseX, 
  mouseY 
}: { 
  config: ShardConfig; 
  mouseX: ReturnType<typeof useMotionValue<number>>; 
  mouseY: ReturnType<typeof useMotionValue<number>>; 
}) {
  // Calculate parallax offset based on depth
  const parallaxX = useTransform(mouseX, (v) => v * config.depth * 40);
  const parallaxY = useTransform(mouseY, (v) => v * config.depth * 40);

  // Apply spring physics for buttery smooth, physical mouse following
  const springX = useSpring(parallaxX, { stiffness: 40, damping: 20, mass: 0.5 });
  const springY = useSpring(parallaxY, { stiffness: 40, damping: 20, mass: 0.5 });

  return (
    // Layer 1: Mouse Parallax Wrapper
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{ x: springX, y: springY }}
    >
      {/* Layer 2: Ambient 3D Drift & Focus Pull */}
      <motion.div
        className={`absolute ${config.position} ${config.size} perspective-container`}
        style={{ filter: `blur(${config.cssBlur}px)` }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          // Infinite ambient drift
          x: [0, config.driftRange.x, 0],
          y: [0, config.driftRange.y, 0],
          rotateX: [config.baseRotation.x, config.baseRotation.x + config.driftRange.rotX, config.baseRotation.x],
          rotateY: [config.baseRotation.y, config.baseRotation.y + config.driftRange.rotY, config.baseRotation.y],
        }}
        transition={{
          opacity: { duration: 1.8, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: 1.8, ease: [0.22, 1, 0.36, 1] },
          x: { duration: 14 + config.depth * 2, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 16 + config.depth * 2, repeat: Infinity, ease: "easeInOut" },
          rotateX: { duration: 18, repeat: Infinity, ease: "easeInOut" },
          rotateY: { duration: 22, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {/* The Glass Material */}
        <div className="relative w-full h-full preserve-3d rounded-4xl p-px bg-[linear-gradient(135deg,hsl(var(--primary)/0.5),transparent_40%,hsl(var(--accent)/0.3))]">
          {/* Inner Glass Surface */}
          <div className="w-full h-full rounded-[calc(2rem-1px)] backdrop-blur-2xl bg-[linear-gradient(135deg,hsl(222_47%_11%/0.6),hsl(222_47%_5%/0.2))] shadow-2xl overflow-hidden">
            {/* Diagonal Light Reflection */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{ background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)' }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Background Component ───
export function GlassArchitectureBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Raw mouse position normalized to -1 to 1
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Normalize mouse position to -1 (top/left) to 1 (bottom/right)
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    const container = containerRef.current;
    container?.addEventListener("mousemove", handleMouseMove);

    return () => {
      container?.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden bg-background">
      {/* The Void / Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(222_47%_8%)_0%,hsl(222_47%_3%)_100%)]" />

      {/* Volumetric Light Sources (Behind the glass to refract through it) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[20%] w-[35vw] h-[35vw] rounded-full bg-accent/20 blur-[100px]" />
      </div>

      {/* 3D Perspective Container for Shards */}
      <div className="absolute inset-0 perspective-container">
        {SHARDS.map((shard) => (
          <GlassShard key={shard.id} config={shard} mouseX={mouseX} mouseY={mouseY} />
        ))}
      </div>

      {/* Subtle Tech Grid Overlay (Anchors the floating glass to a structural plane) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--primary) / 0.2) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--primary) / 0.2) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)",
          }}
        />
      </div>

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at center, transparent 30%, hsl(var(--background)) 100%)' }} />
    </div>
  );
}