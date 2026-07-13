"use client";

import { useRef } from "react";
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring 
} from "motion/react";
import type { ServiceItem } from "@/data/content";
import { 
  Plus, 
  Code2, 
  Palette, 
  FileText, 
  ShieldCheck, 
  type LucideIcon 
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Code2, Palette, FileText, ShieldCheck,
};

interface ScrollAccordionRowProps {
  service: ServiceItem;
  index: number;
  total: number;
}

export function ScrollAccordionRow({ service, index }: ScrollAccordionRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = ICON_MAP[service.icon] || Code2;

  // 1. Local Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.4"],
  });

  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 100, damping: 30, restDelta: 0.001 
  });

  // 2. Derive Open State
  const openState = useTransform(smoothProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

  // 3. Map Visual Properties
  const contentOpacity = useTransform(openState, [0, 1], [0, 1]);
  const contentY = useTransform(openState, [0, 1], [24, 0]);
  const iconRotate = useTransform(openState, [0, 1], [0, 135]);
  
  // Reduced padding expansion for mobile
  const rowPaddingY = useTransform(openState, [0, 1], ["2rem", "4rem"]);

  // 4. Kinetic Icon Physics
  const visualScale = useTransform(openState, [0, 1], [0.85, 1]);
  const visualRotate = useTransform(openState, [0, 1], [-10, 0]);
  const visualClip = useTransform(openState, [0, 1], ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]);
  const ringScale = useTransform(openState, [0, 1], [0.5, 1.8]);
  const ringOpacity = useTransform(openState, [0, 1], [0.6, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ paddingTop: rowPaddingY, paddingBottom: rowPaddingY }}
      className="relative border-b border-white/10 cursor-pointer group"
    >
      {/* Active Background Highlight */}
      <motion.div 
        style={{ opacity: openState }}
        className="absolute inset-0 bg-foreground/[0.02] pointer-events-none transition-colors" 
      />

      {/* Responsive Layout: Flex on mobile, Grid on desktop */}
      <div className="flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-12 items-start md:items-center relative z-10">
        
        {/* LEFT: Index & Title (5 cols) */}
        <div className="w-full md:col-span-5 flex items-center gap-4 md:gap-6">
          <span className="font-mono text-xs text-foreground/40 shrink-0">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="text-2xl md:text-4xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary flex-1">
            {service.title}
          </h3>
          
          {/* The Plus/X Toggle Icon - Pushed to right on mobile */}
          <motion.div 
            style={{ rotate: iconRotate }} 
            className="text-foreground/40 ml-auto md:ml-0 shrink-0"
          >
            <Plus size={24} strokeWidth={1.5} />
          </motion.div>
        </div>

        {/* RIGHT: Description & Kinetic Icon (7 cols) */}
        <motion.div 
          style={{ opacity: contentOpacity, y: contentY }}
          // Stacks vertically on mobile (Icon on top via flex-col-reverse), side-by-side on desktop
          className="w-full md:col-span-7 flex flex-col-reverse md:flex-row items-center md:items-center gap-8 md:gap-12"
        >
          
          {/* Editorial Description */}
          <p className="flex-1 text-lg md:text-2xl text-foreground/70 font-light leading-relaxed text-center md:text-left">
            {service.description}
          </p>

          {/* Kinetic Icon Container */}
          <motion.div 
            style={{ scale: visualScale, rotate: visualRotate, clipPath: visualClip }}
            className="w-24 h-24 md:w-40 md:h-40 rounded-full border border-white/10 flex items-center justify-center relative overflow-hidden bg-foreground/[0.03] shrink-0"
          >
            <Icon className="w-10 h-10 md:w-16 md:h-16 text-primary" strokeWidth={1.2} />
            
            {/* Expanding Decorative Ring */}
            <motion.div 
              style={{ scale: ringScale, opacity: ringOpacity }}
              className="absolute inset-0 border border-primary/40 rounded-full" 
            />
          </motion.div>

        </motion.div>
      </div>
    </motion.div>
  );
}