"use client";

import { useRef } from "react";
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring, 
  useMotionValue 
} from "motion/react";
import { services } from "@/data/content";
import { ScrollAccordionRow } from "./ScrollAccordionRow";

export function ProfessionalServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Ambient Spotlight Physics (Tracks overall section scroll)
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  const spotlightY = useTransform(sectionProgress, [0, 1], ["-10%", "110%"]);
  const spotlightOpacity = useTransform(sectionProgress, [0, 0.2, 0.8, 1], [0, 0.4, 0.4, 0]);

  // 2. Magnetic Orb Physics (Tracks mouse inside the container)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Low stiffness creates a "heavy", fluid lag effect
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    // Snap back to origin when mouse leaves the section
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section ref={sectionRef} id="services" className="relative w-full bg-background py-24 md:py-40 overflow-hidden">
      
      {/* Ambient Spotlight (Cinematic Backlight) */}
      <motion.div 
        style={{ y: spotlightY, opacity: spotlightOpacity }}
        className="absolute left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen"
      />

      {/* Editorial Header */}
      <div className="container mx-auto px-6 md:px-12 mb-16 md:mb-24 relative z-10">
        <span className="font-mono text-xs tracking-[0.2em] text-foreground/40 uppercase block mb-4">
           What We Do
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground uppercase max-w-2xl">
          Capabilities & <span className="text-primary">Expertise</span>
        </h2>
      </div>

      {/* Interactive Container (Catches mouse events for the orb) */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="container mx-auto px-6 md:px-12 relative z-10"
      >
        {/* Magnetic Hover Orb (Desktop Only) */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="absolute top-0 left-0 w-64 h-64 -translate-x-1/2 -translate-y-1/2 bg-accent/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen hidden md:block"
        />

        <div className="border-t border-white/10 relative">
          {services.map((service, index) => (
            <ScrollAccordionRow 
              key={service.id} 
              service={service} 
              index={index} 
              total={services.length} 
            />
          ))}
        </div>
      </div>
      
    </section>
  );
}