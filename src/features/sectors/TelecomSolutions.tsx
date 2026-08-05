"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { sectors } from "@/data/content";
import { DynamicIcon } from "@/lib/icons";

gsap.registerPlugin(ScrollTrigger);

export function TelecomSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  
  // SVG Refs
  const tracePathRef = useRef<SVGPathElement>(null);
  const pulsePathRef = useRef<SVGPathElement>(null);

  // Node & Text Refs
  const simNodeRef = useRef<HTMLDivElement>(null);
  const teleNodeRef = useRef<HTMLDivElement>(null);
  const simTextRef = useRef<HTMLDivElement>(null);
  const teleTextRef = useRef<HTMLDivElement>(null);

  const telecomSector = sectors.find((s) => s.id.trim() === "telecom");
  const simplify = telecomSector?.products.find((p) => p.id.trim() === "simplify");
  const telematicPro = telecomSector?.products.find((p) => p.id.trim() === "telematicpro");

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const tagline = taglineRef.current;
    const trace = tracePathRef.current;
    const pulse = pulsePathRef.current;

    if (!telecomSector || !section || !title || !tagline || !trace || !pulse) return;

    const ctx = gsap.context(() => {
      // ─── 1. Zentry 3D Masked Text Reveal ───
      const titleSplit = new SplitType(title, { types: "words" });
      const taglineSplit = new SplitType(tagline, { types: "words" });

      const wrapWordsInMasks = (words: HTMLElement[]) => {
        words.forEach((word) => {
          const mask = document.createElement("span");
          mask.style.display = "inline-block";
          mask.style.overflow = "hidden";
          mask.style.verticalAlign = "bottom";
          mask.style.paddingBottom = "0.1em";
          word.parentNode?.insertBefore(mask, word);
          mask.appendChild(word);
        });
      };

      wrapWordsInMasks(titleSplit.words as HTMLElement[]);
      wrapWordsInMasks(taglineSplit.words as HTMLElement[]);

      gsap.set([titleSplit.words, taglineSplit.words], {
        rotateX: -90, yPercent: 100, transformOrigin: "center bottom", willChange: "transform",
      });

      gsap.to([titleSplit.words, taglineSplit.words], {
        rotateX: 0, yPercent: 0, stagger: 0.04, duration: 1.2, ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none reverse" },
      });

      // ─── 2. PCB Trace & Pulse Setup ───
      const totalLength = trace.getTotalLength();
      
      gsap.set(trace, { stroke: "hsl(210 40% 98% / 0.15)", strokeWidth: 2 });
      gsap.set(pulse, {
        strokeDasharray: `30 ${totalLength}`,
        strokeDashoffset: totalLength,
        opacity: 0,
      });

      // Initial 3D Node States (SIM lifted/active, Tele receded/inactive)
      gsap.set(simNodeRef.current, { 
        z: 0, 
        scale: 1.1, 
        rotateX: 20, 
        rotateY: -15, 
        opacity: 1,
        willChange: "transform, opacity"
      });
      
      gsap.set(teleNodeRef.current, { 
        z: -150, 
        scale: 0.8, 
        rotateX: 45, 
        rotateY: 0, 
        opacity: 0.4,
        willChange: "transform, opacity"
      });

      // Initial Text States
      gsap.set(simTextRef.current, { opacity: 1, y: 0, filter: "blur(0px)" });
      gsap.set(teleTextRef.current, { opacity: 0, y: 20, filter: "blur(4px)" });

      // ─── 3. The Data Transmission Timeline ───
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
        },
      });

      // 0% to 40%: Hold SIM State
      tl.to({}, { duration: 0.4 });

      // 40% to 60%: The Transmission (Packet shoots down the trace)
      tl.to(pulse, { opacity: 1, duration: 0.05 }, 0.4);
      tl.to(pulse, { 
        strokeDashoffset: -30, 
        duration: 0.2, 
        ease: "power2.inOut" 
      }, 0.4);
      
      // Crossfade Text
      tl.to(simTextRef.current, { opacity: 0, y: -20, filter: "blur(4px)", duration: 0.15 }, 0.45);
      tl.to(teleTextRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.15 }, 0.45);

      // 3D Node Swap: SIM recedes, Tele lifts
      tl.to(simNodeRef.current, { 
        z: -150, 
        scale: 0.8, 
        rotateX: 45, 
        rotateY: 0, 
        opacity: 0.4,
        duration: 0.2,
        ease: "power2.inOut"
      }, 0.45);
      
      tl.to(teleNodeRef.current, { 
        z: 0, 
        scale: 1.1, 
        rotateX: 20, 
        rotateY: -15, 
        opacity: 1,
        duration: 0.2,
        ease: "power2.inOut"
      }, 0.45);

      tl.to(pulse, { opacity: 0, duration: 0.05 }, 0.58);

      // 60% to 100%: Hold Tele State
      tl.to({}, { duration: 0.4 });

      return () => {
        titleSplit.revert();
        taglineSplit.revert();
      };
    }, section);

    return () => ctx.revert();
  }, [telecomSector]);

  if (!telecomSector || !simplify || !telematicPro) return null;

  return (
    <section
      ref={sectionRef}
      id="telecom"
      className="relative h-screen w-full overflow-hidden bg-background"
      aria-label="Telecom and Mobility Solutions"
    >
      {/* Subtle PCB Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(210 40% 98%) 1px, transparent 1px), linear-gradient(90deg, hsl(210 40% 98%) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
        }}
      />

      <div className="relative mx-auto grid h-full max-w-7xl grid-cols-12 gap-8 px-6">
        
        {/* ─── TOP LEFT: Zentry Title & Tagline ─── */}
        <div className="col-span-12 md:col-span-5 flex flex-col justify-start pt-24 md:pt-32 z-10">
          <h2 ref={titleRef} className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-foreground">
            {telecomSector.title.trim()}
          </h2>
          <p ref={taglineRef} className="mt-4 max-w-md text-[clamp(1rem,1.5vw,1.25rem)] text-foreground/60 font-light">
            {telecomSector.tagline.trim()}
          </p>
        </div>

        {/* ─── CENTER RIGHT: 3D PCB Circuit Stage ─── */}
        <div className="col-span-12 md:col-span-7 flex items-center justify-center relative">
          <div 
            className="relative w-full max-w-[500px] aspect-square"
            style={{ perspective: "1200px" }}
          >
            
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="telecom-pulse" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(190 90% 50%)" />
                  <stop offset="100%" stopColor="hsl(30 90% 55%)" />
                </linearGradient>
              </defs>

              <path
                ref={tracePathRef}
                d="M 280 180 L 280 210 L 210 280 L 180 280"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                ref={pulsePathRef}
                d="M 280 180 L 280 210 L 210 280 L 180 280"
                fill="none"
                stroke="url(#telecom-pulse)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: "drop-shadow(0 0 8px hsl(190 90% 50%)) drop-shadow(0 0 12px hsl(30 90% 55%))" }}
              />
            </svg>

            {/* SIMplify Node (Top Right) */}
            <div 
              ref={simNodeRef}
              className="absolute left-[70%] top-[30%] -translate-x-1/2 -translate-y-1/2 w-28 h-28"
              style={{ transformStyle: "preserve-3d" }}
            >
              <TelecomPrism icon={simplify.icon} color="cyan" />
            </div>

            {/* TelematicPro Node (Bottom Left) */}
            <div 
              ref={teleNodeRef}
              className="absolute left-[30%] top-[70%] -translate-x-1/2 -translate-y-1/2 w-28 h-28"
              style={{ transformStyle: "preserve-3d" }}
            >
              <TelecomPrism icon={telematicPro.icon} color="amber" />
            </div>

            {/* SIMplify Text (Top Right of SIM Node) */}
            <div 
              ref={simTextRef}
              className="absolute left-[85%] top-[20%] -translate-y-1/2 pl-6 text-left w-48 hidden md:block will-change-[transform,opacity,filter]"
            >
              <h3 className="text-xl font-bold text-foreground mb-1">{simplify.name.trim()}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{simplify.description.trim()}</p>
            </div>

            {/* TelematicPro Text (Bottom Left of Tele Node) */}
            <div 
              ref={teleTextRef}
              className="absolute left-[15%] top-[80%] -translate-x-full -translate-y-1/2 pr-6 text-right w-48 hidden md:block will-change-[transform,opacity,filter]"
            >
              <h3 className="text-xl font-bold text-foreground mb-1">{telematicPro.name.trim()}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{telematicPro.description.trim()}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Fallback Text */}
      <div className="md:hidden absolute bottom-12 left-0 right-0 px-6 grid grid-cols-2 gap-6 text-center z-10">
         <div>
           <h3 className="text-lg font-bold text-foreground">{simplify.name.trim()}</h3>
           <p className="text-xs text-foreground/60 mt-1">{simplify.description.trim()}</p>
         </div>
         <div>
           <h3 className="text-lg font-bold text-foreground">{telematicPro.name.trim()}</h3>
           <p className="text-xs text-foreground/60 mt-1">{telematicPro.description.trim()}</p>
         </div>
      </div>
    </section>
  );
}

// ─── 3D Holographic Glass Slab Component (Telecom Edition) ───
function TelecomPrism({ icon, color }: { icon: string; color: "cyan" | "amber" }) {
  const glowColor = color === "cyan" ? "hsl(190 90% 50%)" : "hsl(30 90% 55%)";
  
  return (
    <div className="relative w-full h-full rotate-45" style={{ transformStyle: "preserve-3d" }}>
      
      {/* 1. Deep Aura / Volumetric Shadow - Reduced opacity for soft glow */}
      <div 
        className="absolute inset-0 rounded-2xl blur-3xl opacity-30 -z-10"
        style={{ 
          backgroundColor: glowColor,
          transform: "translateZ(-60px) scale(1.5)" 
        }} 
      />
      
      {/* 2. Back Glass Face - Lighter background for more transparency */}
      <div 
        className="absolute inset-0 rounded-2xl border border-white/10 bg-black/40"
        style={{ transform: "translateZ(-25px)" }}
      />

      {/* 3. Front Glass Face */}
      <div 
        className="absolute inset-0 rounded-2xl border border-white/40 bg-gradient-to-br from-white/15 via-white/5 to-transparent shadow-[inset_0_0_30px_rgba(255,255,255,0.15)]"
        style={{ transform: "translateZ(25px)" }}
      />

      {/* 4. The Icon */}
      <div 
        className="absolute inset-0 flex items-center justify-center -rotate-45"
        style={{ transform: "translateZ(0px)" }}
      >
        <DynamicIcon 
          name={icon} 
          className="h-10 w-10 drop-shadow-lg" 
          style={{ color: glowColor }}
        />
      </div>
    </div>
  );
}