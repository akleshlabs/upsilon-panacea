"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { 
  Sprout, HeartPulse, CardSim, Car, Zap, Network, 
  type LucideIcon 
} from "lucide-react";
import type { Sector } from "@/data/content";

const ICON_MAP: Record<string, LucideIcon> = {
  Sprout, HeartPulse, CardSim, Car, Zap, Network,
};

interface SectorSectionProps {
  sector: Sector;
}

export function SectorSection({ sector }: SectorSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

 // ─── 1. ALL HOOKS MUST BE AT THE VERY TOP ───
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 30, 
    restDelta: 0.001 
  });

  // Phase 1: Node 1 ignites
  const node1Scale = useTransform(smoothProgress, [0, 0.15], [0, 1]);
  const node1TextOp = useTransform(smoothProgress, [0.15, 0.30], [0, 1]);
  const node1TextY = useTransform(smoothProgress, [0.15, 0.30], [20, 0]);

  // Phase 2: The Network Line draws
  const lineDraw = useTransform(smoothProgress, [0.30, 0.65], [0, 1]);

  // Phase 3: Node 2 ignites
  const node2Scale = useTransform(smoothProgress, [0.65, 0.80], [0, 1]);
  const node2TextOp = useTransform(smoothProgress, [0.80, 0.95], [0, 1]);
  const node2TextY = useTransform(smoothProgress, [0.80, 0.95], [20, 0]);

  // ─── 2. EARLY RETURN (Only AFTER all hooks have executed) ───
  if (sector.products.length < 2) return null;

  const product1 = sector.products[0];
  const product2 = sector.products[1];
  const Icon1 = ICON_MAP[product1.icon] || Zap;
  const Icon2 = ICON_MAP[product2.icon] || Zap;

  const mainTitle = sector.title.split(' ')[0].toUpperCase();
  const titleChars = mainTitle.split("");
  
  return (
    <section ref={sectionRef} className="relative h-[250vh] w-full bg-background" id={sector.id}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex">
        
        {/* LEFT ANCHOR: 30% Area (Vertical Editorial Typography) */}
        <div className="relative z-20 w-[30%] h-full flex items-center justify-center border-r border-white/5">
          <div className="flex flex-col items-center gap-2 md:gap-4 h-[60%] justify-center">
            {titleChars.map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tight text-foreground/5 uppercase leading-none"
              >
                {char}
              </motion.span>
            ))}
          </div>
          
          {/* System Log / Tagline Anchor */}
          <motion.div 
            className="absolute bottom-12 left-8 md:left-12 max-w-[200px]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
             <p className="text-[10px] font-mono tracking-widest text-primary/60 uppercase mb-2">
                Sector_{sector.id}
             </p>
             <p className="text-sm text-foreground/60 font-light leading-relaxed">
               {sector.tagline}
             </p>
          </motion.div>
        </div>

        {/* RIGHT CANVAS: 70% Area (The Constellation) */}
        <div className="relative z-10 w-[70%] h-full">
          
          {/* Ambient Radar Grid Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay">
             <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(to right, hsl(var(--primary) / 0.08) 1px, transparent 1px),
                  linear-gradient(to bottom, hsl(var(--primary) / 0.08) 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
                maskImage: "radial-gradient(circle at center, black 10%, transparent 80%)",
                WebkitMaskImage: "radial-gradient(circle at center, black 10%, transparent 80%)",
              }}
            />
          </div>

          {/* SVG Network Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`line-grad-${sector.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
              </linearGradient>
            </defs>
            
            {/* Faint background radar rings for depth */}
            <circle cx="250" cy="600" r="200" fill="none" stroke="hsl(var(--foreground) / 0.03)" strokeWidth="1" />
            <circle cx="750" cy="300" r="200" fill="none" stroke="hsl(var(--foreground) / 0.03)" strokeWidth="1" />
            
            {/* The animated curved connection line */}
            <motion.path 
              d="M 250 600 C 500 600, 500 300, 750 300" 
              fill="none" 
              stroke={`url(#line-grad-${sector.id})`} 
              strokeWidth="3" 
              style={{ pathLength: lineDraw }}
              strokeLinecap="round"
            />
          </svg>

          {/* Node 1 (Bottom Left) */}
          <div className="absolute left-[25%] top-[60%] -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <motion.div 
              className="relative z-10 origin-center"
              style={{ scale: node1Scale }}
            >
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full glass flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.6)] border border-primary/40">
                <Icon1 className="w-8 h-8 md:w-12 md:h-12 text-primary" />
                {/* Infinite Pulse ring */}
                <motion.div 
                  className="absolute inset-0 rounded-full border border-primary/60"
                  animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                />
              </div>
            </motion.div>
            
            <motion.div 
              className="flex flex-col items-center md:items-start text-center md:text-left"
              style={{ opacity: node1TextOp, y: node1TextY }}
            >
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-foreground uppercase leading-none">
                {product1.name}
              </h3>
              <p className="text-[10px] md:text-xs font-mono tracking-widest text-primary/80 mt-2 uppercase">
                [ SYS.{product1.id.toUpperCase()} ]
              </p>
              <p className="text-sm text-foreground/60 mt-4 max-w-[250px] font-light leading-relaxed">
                {product1.description}
              </p>
              {product1.slogan && (
                <p className="text-xs font-light text-accent/80 italic mt-3 max-w-[200px] border-l border-accent/30 pl-3">
                  {product1.slogan}
                </p>
              )}
            </motion.div>
          </div>

          {/* Node 2 (Top Right) */}
          <div className="absolute left-[75%] top-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row-reverse items-center md:items-start gap-6 md:gap-8">
            <motion.div 
              className="relative z-10 origin-center"
              style={{ scale: node2Scale }}
            >
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full glass flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.6)] border border-accent/40">
                <Icon2 className="w-8 h-8 md:w-12 md:h-12 text-accent" />
                {/* Infinite Pulse ring (Delayed) */}
                <motion.div 
                  className="absolute inset-0 rounded-full border border-accent/60"
                  animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 1.25 }}
                />
              </div>
            </motion.div>
            
            <motion.div 
              className="flex flex-col items-center md:items-end text-center md:text-right"
              style={{ opacity: node2TextOp, y: node2TextY }}
            >
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-foreground uppercase leading-none">
                {product2.name}
              </h3>
              <p className="text-[10px] md:text-xs font-mono tracking-widest text-accent/80 mt-2 uppercase">
                [ SYS.{product2.id.toUpperCase()} ]
              </p>
              <p className="text-sm text-foreground/60 mt-4 max-w-[250px] font-light leading-relaxed">
                {product2.description}
              </p>
              {product2.slogan && (
                <p className="text-xs font-light text-primary/80 italic mt-3 max-w-[200px] border-r border-primary/30 pr-3">
                  {product2.slogan}
                </p>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}