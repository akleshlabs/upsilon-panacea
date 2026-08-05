"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { sectors } from "@/data/content";
import { DynamicIcon } from "@/lib/icons";

gsap.registerPlugin(ScrollTrigger);

export function APISolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  
  // SVG Refs
  const meshRef = useRef<SVGGElement>(null);
  const packet1Ref = useRef<SVGPathElement>(null);
  const packet2Ref = useRef<SVGPathElement>(null);

  // Node & Text Refs
  const apiNodeRef = useRef<HTMLDivElement>(null);
  const devNodeRef = useRef<HTMLDivElement>(null);
  const apiTextRef = useRef<HTMLDivElement>(null);
  const devTextRef = useRef<HTMLDivElement>(null);

  const apiSector = sectors.find((s) => s.id.trim() === "api-dev");
  const rapidApi = apiSector?.products.find((p) => p.id.trim() === "rapidapi");
  const apiNexus = apiSector?.products.find((p) => p.id.trim() === "apinexus");

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const tagline = taglineRef.current;

    if (!apiSector || !section || !title || !tagline) return;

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

      // ─── 2. Neural Mesh & Packet Setup ───
      const p1 = packet1Ref.current;
      const p2 = packet2Ref.current;
      
      if (p1 && p2) {
        const len1 = p1.getTotalLength();
        const len2 = p2.getTotalLength();

        // Packets start hidden at the beginning of their paths
        gsap.set(p1, { strokeDasharray: `40 ${len1}`, strokeDashoffset: len1, opacity: 0 });
        gsap.set(p2, { strokeDasharray: `40 ${len2}`, strokeDashoffset: len2, opacity: 0 });
      }

      // Initial 3D Node States (API lifted, Dev receded)
      gsap.set(apiNodeRef.current, { 
        z: 0, scale: 1.1, rotateX: 20, rotateY: -15, opacity: 1, willChange: "transform, opacity" 
      });
      gsap.set(devNodeRef.current, { 
        z: -150, scale: 0.8, rotateX: 45, rotateY: 0, opacity: 0.4, willChange: "transform, opacity" 
      });

      // Initial Text States
      gsap.set(apiTextRef.current, { opacity: 1, y: 0, filter: "blur(0px)" });
      gsap.set(devTextRef.current, { opacity: 0, y: 20, filter: "blur(4px)" });

      // ─── 3. The Network Traffic Timeline ───
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
        },
      });

      // 0% to 40%: Hold API State
      tl.to({}, { duration: 0.4 });

      // 40% to 60%: The Transmission (Packets route through the mesh)
      if (p1 && p2) {
        tl.to(p1, { opacity: 1, duration: 0.05 }, 0.4);
        tl.to(p2, { opacity: 1, duration: 0.05 }, 0.42); // Slight delay for second packet

        // Packet 1 travels the top route
        tl.to(p1, { strokeDashoffset: -40, duration: 0.2, ease: "power2.inOut" }, 0.4);
        // Packet 2 travels the bottom route
        tl.to(p2, { strokeDashoffset: -40, duration: 0.2, ease: "power2.inOut" }, 0.42);

        tl.to(p1, { opacity: 0, duration: 0.05 }, 0.58);
        tl.to(p2, { opacity: 0, duration: 0.05 }, 0.60);
      }

      // Crossfade Text & Nodes
      tl.to(apiTextRef.current, { opacity: 0, y: -20, filter: "blur(4px)", duration: 0.15 }, 0.45);
      tl.to(devTextRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.15 }, 0.45);

      // 3D Node Swap
      tl.to(apiNodeRef.current, { 
        z: -150, scale: 0.8, rotateX: 45, rotateY: 0, opacity: 0.4, duration: 0.2, ease: "power2.inOut" 
      }, 0.45);
      
      tl.to(devNodeRef.current, { 
        z: 0, scale: 1.1, rotateX: 20, rotateY: -15, opacity: 1, duration: 0.2, ease: "power2.inOut" 
      }, 0.45);

      // 60% to 100%: Hold Dev State
      tl.to({}, { duration: 0.4 });

      return () => {
        titleSplit.revert();
        taglineSplit.revert();
      };
    }, section);

    return () => ctx.revert();
  }, [apiSector]);

  if (!apiSector || !rapidApi || !apiNexus) return null;

  return (
    <section
      ref={sectionRef}
      id="api-dev"
      className="relative h-screen w-full overflow-hidden bg-background"
      aria-label="API and Developer Solutions"
    >
      {/* Dot Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(hsl(210 40% 98%) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
        }}
      />

      <div className="relative mx-auto grid h-full max-w-7xl grid-cols-12 gap-8 px-6">
        
        {/* ─── TOP LEFT: Zentry Title & Tagline ─── */}
        <div className="col-span-12 md:col-span-5 flex flex-col justify-start pt-24 md:pt-32 z-10">
          <h2 ref={titleRef} className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-foreground">
            {apiSector.title.trim()}
          </h2>
          <p ref={taglineRef} className="mt-4 max-w-md text-[clamp(1rem,1.5vw,1.25rem)] text-foreground/60 font-light">
            {apiSector.tagline.trim()}
          </p>
        </div>

        {/* ─── CENTER RIGHT: Neural Network Stage ─── */}
        <div className="col-span-12 md:col-span-7 flex items-center justify-center relative">
          <div 
            className="relative w-full max-w-[500px] aspect-square"
            style={{ perspective: "1200px" }}
          >
            
            <svg viewBox="0 0 500 500" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="api-packet" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(270 90% 60%)" /> {/* Purple */}
                  <stop offset="100%" stopColor="hsl(140 70% 50%)" /> {/* Green */}
                </linearGradient>
              </defs>

              {/* Static Mesh (Constellation Lines) */}
              <g ref={meshRef} stroke="hsl(210 40% 98% / 0.1)" strokeWidth="1" fill="none">
                <path d="M 150 150 L 250 100 L 350 150 L 400 250 L 350 350 L 250 400 L 150 350 L 100 250 Z" />
                <path d="M 150 150 L 250 250 L 350 350" />
                <path d="M 350 150 L 250 250 L 150 350" />
                <path d="M 100 250 L 250 250 L 400 250" />
                {/* Node Dots */}
                <circle cx="250" cy="100" r="3" fill="hsl(210 40% 98% / 0.3)" />
                <circle cx="250" cy="250" r="4" fill="hsl(210 40% 98% / 0.3)" />
                <circle cx="250" cy="400" r="3" fill="hsl(210 40% 98% / 0.3)" />
                <circle cx="100" cy="250" r="3" fill="hsl(210 40% 98% / 0.3)" />
                <circle cx="400" cy="250" r="3" fill="hsl(210 40% 98% / 0.3)" />
              </g>

              {/* Animated Data Packets */}
              {/* Packet 1: Top Route */}
              <path
                ref={packet1Ref}
                d="M 150 150 L 250 100 L 350 150 L 400 250 L 350 350"
                fill="none"
                stroke="url(#api-packet)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: "drop-shadow(0 0 8px hsl(270 90% 60%))" }}
              />
              
              {/* Packet 2: Bottom Route */}
              <path
                ref={packet2Ref}
                d="M 150 150 L 100 250 L 150 350 L 250 400 L 350 350"
                fill="none"
                stroke="url(#api-packet)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: "drop-shadow(0 0 8px hsl(140 70% 50%))" }}
              />
            </svg>

            {/* RapidAPI Node (Top Left: 150, 150 -> 30%, 30%) */}
            <div 
              ref={apiNodeRef}
              className="absolute left-[30%] top-[30%] -translate-x-1/2 -translate-y-1/2 w-28 h-28"
              style={{ transformStyle: "preserve-3d" }}
            >
              <DevPrism icon={rapidApi.icon} color="purple" />
            </div>

            {/* APINexus Node (Bottom Right: 350, 350 -> 70%, 70%) */}
            <div 
              ref={devNodeRef}
              className="absolute left-[70%] top-[70%] -translate-x-1/2 -translate-y-1/2 w-28 h-28"
              style={{ transformStyle: "preserve-3d" }}
            >
              <DevPrism icon={apiNexus.icon} color="green" />
            </div>

            {/* RapidAPI Text (Top Left of Node) */}
            <div 
              ref={apiTextRef}
              className="absolute left-[15%] top-[15%] -translate-x-full -translate-y-full pr-6 pb-6 text-right w-48 hidden md:block will-change-[transform,opacity,filter]"
            >
              <h3 className="text-xl font-bold text-foreground mb-1">{rapidApi.name.trim()}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{rapidApi.description.trim()}</p>
            </div>

            {/* APINexus Text (Bottom Right of Node) */}
            <div 
              ref={devTextRef}
              className="absolute left-[85%] top-[85%] -translate-y-1/2 pl-6 text-left w-48 hidden md:block will-change-[transform,opacity,filter]"
            >
              <h3 className="text-xl font-bold text-foreground mb-1">{apiNexus.name.trim()}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{apiNexus.description.trim()}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Fallback Text */}
      <div className="md:hidden absolute bottom-12 left-0 right-0 px-6 grid grid-cols-2 gap-6 text-center z-10">
         <div>
           <h3 className="text-lg font-bold text-foreground">{rapidApi.name.trim()}</h3>
           <p className="text-xs text-foreground/60 mt-1">{rapidApi.description.trim()}</p>
         </div>
         <div>
           <h3 className="text-lg font-bold text-foreground">{apiNexus.name.trim()}</h3>
           <p className="text-xs text-foreground/60 mt-1">{apiNexus.description.trim()}</p>
         </div>
      </div>
    </section>
  );
}

// ─── 3D Holographic Glass Slab Component (Dev Edition) ───
function DevPrism({ icon, color }: { icon: string; color: "purple" | "green" }) {
  const glowColor = color === "purple" ? "hsl(270 90% 60%)" : "hsl(140 70% 50%)";
  
  return (
    <div className="relative w-full h-full rotate-45" style={{ transformStyle: "preserve-3d" }}>
      
      {/* 1. Deep Aura */}
      <div 
        className="absolute inset-0 rounded-2xl blur-3xl opacity-30 -z-10"
        style={{ 
          backgroundColor: glowColor,
          transform: "translateZ(-60px) scale(1.5)" 
        }} 
      />
      
      {/* 2. Back Glass */}
      <div 
        className="absolute inset-0 rounded-2xl border border-white/10 bg-black/40"
        style={{ transform: "translateZ(-25px)" }}
      />

      {/* 3. Front Glass */}
      <div 
        className="absolute inset-0 rounded-2xl border border-white/40 bg-gradient-to-br from-white/15 via-white/5 to-transparent shadow-[inset_0_0_30px_rgba(255,255,255,0.15)]"
        style={{ transform: "translateZ(25px)" }}
      />

      {/* 4. Icon */}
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