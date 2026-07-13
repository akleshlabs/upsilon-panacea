"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { sectors } from "@/data/content";
import { GlassPanel } from "./GlassPanel";

export function FinancialSolutions() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // 3D Ring Rotation: 0 to -288 degrees (4 steps of 72deg for 5 cards)
  const cylinderRotateY = useTransform(scrollYProgress, [0, 1], [0, -288]);

  // ✅ PERFECT SYNC: Text and first card appear together instantly in the first 2% of the scroll
  const anchorRotateX = useTransform(scrollYProgress, [0, 0.02], [-90, 0]);
  const anchorOpacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const financialSector = sectors.find(s => s.id === "financial");
  if (!financialSector) return null;

  return (
    <section ref={sectionRef} className="relative h-[400vh] w-full bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex">
        
        {/* Background: Subtle Tech Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary) / 0.2) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary) / 0.2) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }} />
        </div>

        {/* LEFT ANCHOR: 30% Area */}
        <div className="relative z-20 w-[30%] h-full flex flex-col justify-center p-8 md:p-12 lg:p-16 perspective-container">
          <motion.div
            style={{ 
              rotateX: anchorRotateX, 
              opacity: anchorOpacity,
              transformOrigin: "top",
            }}
            className="w-full"
          >
            <div className="text-xs font-mono tracking-[0.3em] text-primary uppercase mb-6">
              Sector 01
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-foreground uppercase leading-[0.9] mb-8">
              Financial<br />
              <span className="text-gradient">Solutions</span>
            </h2>
            <p className="max-w-xs text-base text-foreground/60 leading-relaxed font-light">
              {financialSector.tagline}
            </p>
          </motion.div>
        </div>

        {/* RIGHT CORRIDOR: 70% Area - The 3D Ring */}
        <div className="relative z-10 w-[70%] h-full flex items-center justify-center perspective-container overflow-hidden">
          <motion.div 
            className="relative w-full h-full preserve-3d flex items-center justify-center"
            style={{ rotateY: cylinderRotateY }}
          >
            {financialSector.products.map((product, index) => (
              <GlassPanel 
                key={product.id} 
                product={product} 
                index={index} 
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom Progress Indicator */}
        {/* <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-foreground/5 z-30">
          <motion.div className="h-full bg-gradient-to-r from-primary to-accent origin-left" style={{ scaleX: progressBarWidth }} />
        </div> */}
      </div>
    </section>
  );
}