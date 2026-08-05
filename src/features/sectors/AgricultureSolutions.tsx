"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sectors } from "@/data/content";
import { DynamicIcon } from "@/lib/icons";

gsap.registerPlugin(ScrollTrigger);

export function AgricultureSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  
  const coreDiamondRef = useRef<HTMLDivElement>(null);
  const mediDiamondRef = useRef<HTMLDivElement>(null);
  const kisanDiamondRef = useRef<HTMLDivElement>(null);
  
  const titleRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const mediTextRef = useRef<HTMLDivElement>(null);
  const kisanTextRef = useRef<HTMLDivElement>(null);

  const agriSector = sectors.find((s) => s.id.trim() === "agriculture");
  const mediSync = agriSector?.products.find((p) => p.id.trim() === "medisync");
  const kisanSewa = agriSector?.products.find((p) => p.id.trim() === "kisansewa");

  useEffect(() => {
    const section = sectionRef.current;
    if (!agriSector || !section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
        },
      });

      // ─── Initial States ───
      // Core diamond starts visible but slightly back and small
      gsap.set(coreDiamondRef.current, { 
        z: -200, 
        scale: 0.6, 
        opacity: 1, 
        rotateX: 30,
        rotateY: 0 
      });
      
      gsap.set([mediDiamondRef.current, kisanDiamondRef.current], { 
        opacity: 0, 
        scale: 0.5, 
        x: 0, 
        y: 0, 
        z: 0, 
        rotateY: 0 
      });
      
      // Title and tagline start hidden
      gsap.set([titleRef.current, taglineRef.current], { opacity: 0, y: 30 });
      gsap.set([mediTextRef.current, kisanTextRef.current], { opacity: 0, y: 40 });

      // ─── STEP 1: Entry & Title Reveal (0% to 40%) ───
      // Core diamond flies forward and settles
      tl.to(coreDiamondRef.current, {
        z: 0,
        scale: 1,
        rotateX: 20,
        duration: 0.8,
        ease: "power2.out",
      }, 0);

      // Title and tagline fade in early and STAY visible
      tl.to(titleRef.current, { 
        opacity: 1, 
        y: 0, 
        duration: 0.3, 
        ease: "power3.out" 
      }, 0.3);
      
      tl.to(taglineRef.current, { 
        opacity: 1, 
        y: 0, 
        duration: 0.3, 
        ease: "power3.out" 
      }, 0.5);
      
      // Hold for reading
      tl.to({}, { duration: 0.4 }, 0.8);

      // ─── STEP 2: The 3D Split (40% to 70%) ───
      // Core diamond expands and dissolves
      tl.to(coreDiamondRef.current, { 
        scale: 1.5, 
        opacity: 0, 
        filter: "blur(10px)",
        duration: 0.3, 
        ease: "power2.in" 
      }, 1.2);

      // MediSync slides left and down (closer positioning)
      tl.to(mediDiamondRef.current, {
        x: -60,
        y: 40,
        z: -150,
        rotateY: 20,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "power3.inOut",
      }, 1.2);

      // KisanSewa slides right and up (closer positioning)
      tl.to(kisanDiamondRef.current, {
        x: 20,
        y: -40,
        z: -150,
        rotateY: -20,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "power3.inOut",
      }, 1.2);

      // ─── STEP 3: Product Text Reveal (70% to 100%) ───
      tl.to(mediTextRef.current, { 
        opacity: 1, 
        y: 0, 
        duration: 0.4, 
        ease: "power2.out" 
      }, 2.0);
      
      tl.to(kisanTextRef.current, { 
        opacity: 1, 
        y: 0, 
        duration: 0.4, 
        ease: "power2.out" 
      }, 2.2);

      // Hold final state
      tl.to({}, { duration: 0.3 }, 2.4);

    }, section);

    return () => ctx.revert();
  }, [agriSector]);

  if (!agriSector || !mediSync || !kisanSewa) return null;

  return (
    <section
      ref={sectionRef}
      id="agriculture"
      className="relative h-screen w-full overflow-hidden bg-background"
      aria-label="Agriculture and Lifestyle Solutions"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-background via-background to-black pointer-events-none" />

      <div className="relative mx-auto grid h-full max-w-7xl grid-cols-12 gap-8 px-6">
        
        {/* ─── TOP LEFT: Title & Tagline (Always visible after entry) ─── */}
        <div className="col-span-12 md:col-span-5 flex flex-col justify-start pt-24 md:pt-32 z-10">
          <div ref={titleRef}>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-foreground">
              {agriSector.title.trim()}
            </h2>
          </div>
          <div ref={taglineRef} className="mt-4">
            <p className="max-w-md text-[clamp(1rem,1.5vw,1.25rem)] text-foreground/60 font-light">
              {agriSector.tagline.trim()}
            </p>
          </div>
        </div>

        {/* ─── CENTER RIGHT: 3D Stage ─── */}
        <div className="col-span-12 md:col-span-7 flex items-center justify-center relative">
          
          <div 
            ref={stageRef}
            className="relative w-[500px] h-[400px]"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          >
            <div 
              ref={coreDiamondRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32"
              style={{ transformStyle: "preserve-3d" }}
            >
              <DiamondPrism icon="Sprout" isCore />
            </div>

            <div 
              ref={mediDiamondRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28"
              style={{ transformStyle: "preserve-3d" }}
            >
              <DiamondPrism icon={mediSync.icon} color="magenta" />
            </div>

            <div 
              ref={kisanDiamondRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28"
              style={{ transformStyle: "preserve-3d" }}
            >
              <DiamondPrism icon={kisanSewa.icon} color="emerald" />
            </div>
          </div>

          {/* ─── MEDI SYNC TEXT (Bottom Left of MediSync Icon) ─── */}
          <div 
            ref={mediTextRef}
            className="absolute left-[15%] bottom-[20%] max-w-[200px] text-left z-10"
          >
            <h3 className="text-lg font-bold text-foreground mb-2">{mediSync.name.trim()}</h3>
            <p className="text-sm text-foreground/60 leading-relaxed">{mediSync.description.trim()}</p>
          </div>

          {/* ─── KISAN SEWA TEXT (Top Right of KisanSewa Icon) ─── */}
          <div 
            ref={kisanTextRef}
            className="absolute right-[15%] top-[20%] max-w-[200px] text-right z-10"
          >
            <h3 className="text-lg font-bold text-foreground mb-2">{kisanSewa.name.trim()}</h3>
            <p className="text-sm text-foreground/60 leading-relaxed">{kisanSewa.description.trim()}</p>
            {kisanSewa.slogan && (
              <p className="mt-2 text-xs italic text-accent font-mono">
                &quot;{kisanSewa.slogan.trim()}&quot;
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function DiamondPrism({ icon, color, isCore }: { icon: string; color?: "magenta" | "emerald"; isCore?: boolean }) {
  const glowColor = color === "magenta" ? "hsl(320 85% 60%)" : color === "emerald" ? "hsl(145 80% 45%)" : "hsl(210 40% 98%)";
  
  return (
    <div className="relative w-full h-full rotate-45" style={{ transformStyle: "preserve-3d" }}>
      <div 
        className="absolute inset-0 rounded-2xl blur-3xl opacity-30 -z-10"
        style={{ 
          backgroundColor: glowColor,
          transform: "translateZ(-60px) scale(1.5)" 
        }} 
      />
      
      <div 
        className="absolute inset-0 rounded-2xl border border-white/10 bg-black/40"
        style={{ transform: "translateZ(-25px)" }}
      />

      <div 
        className="absolute inset-0 rounded-2xl border border-white/40 bg-gradient-to-br from-white/15 via-white/5 to-transparent shadow-[inset_0_0_30px_rgba(255,255,255,0.15)]"
        style={{ transform: "translateZ(25px)" }}
      />

      <div 
        className="absolute inset-0 flex items-center justify-center -rotate-45"
        style={{ transform: "translateZ(0px)" }}
      >
        <DynamicIcon 
          name={icon} 
          className={`${isCore ? "h-14 w-14" : "h-10 w-10"} drop-shadow-lg`} 
          style={{ color: glowColor }}
        />
      </div>
    </div>
  );
}