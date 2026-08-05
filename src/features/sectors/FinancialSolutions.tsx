"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { sectors } from "@/data/content";
import { DynamicIcon } from "@/lib/icons";

gsap.registerPlugin(ScrollTrigger);

// 3D Spatial Coordinates for the Cross/Plus Formation
const DIAMOND_POSITIONS = [
  { x: 0, y: 0, z: 0, rotateX: 20, rotateY: -15, scale: 1.1, opacity: 1 }, // Center (Active/Lifted)
  { x: 0, y: -110, z: -150, rotateX: 45, rotateY: 0, scale: 0.8, opacity: 0.4 }, // Top (Receded)
  { x: 110, y: 0, z: -150, rotateX: 45, rotateY: 0, scale: 0.8, opacity: 0.4 }, // Right
  { x: 0, y: 110, z: -150, rotateX: 45, rotateY: 0, scale: 0.8, opacity: 0.4 }, // Bottom
  { x: -110, y: 0, z: -150, rotateX: 45, rotateY: 0, scale: 0.8, opacity: 0.4 }, // Left
];

export function FinancialSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const financialSector = sectors.find((s) => s.id.trim() === "financial");

  // ─── HOOK 1: Zentry Text Reveal & 3D Carousel ───
  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const tagline = taglineRef.current;

    if (!financialSector) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!section || !title || !tagline) return;

    const ctx = gsap.context(() => {
      // 1. Zentry 3D Masked Text Reveal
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

      // 2. Initial 3D Icon States
      iconRefs.current.forEach((iconEl, index) => {
        if (!iconEl) return;
        const pos = DIAMOND_POSITIONS[index];
        gsap.set(iconEl, {
          x: pos.x, y: pos.y, z: pos.z,
          scale: pos.scale, opacity: pos.opacity,
          rotateX: pos.rotateX, rotateY: pos.rotateY,
          willChange: "transform, opacity",
        });
      });

      // 3. Scrubbed 3D Carousel Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 5}`,
          pin: true,
          scrub: 1,
        },
      });

      const steps = financialSector.products.length;
      for (let step = 0; step < steps; step++) {
        iconRefs.current.forEach((iconEl, iconIndex) => {
          if (!iconEl) return;
          const positionIndex = (iconIndex - step + steps) % steps;
          const targetPos = DIAMOND_POSITIONS[positionIndex];

          tl.to(iconEl, {
            x: targetPos.x,
            y: targetPos.y,
            z: targetPos.z,
            scale: targetPos.scale,
            rotateX: targetPos.rotateX,
            rotateY: targetPos.rotateY,
            opacity: targetPos.opacity,
            duration: 1,
            ease: "power2.inOut",
          }, step + 1);
        });

        tl.call(() => setActiveIndex(step), [], step + 1.5);
      }

      return () => {
        titleSplit.revert();
        taglineSplit.revert();
      };
    }, section);

    return () => ctx.revert();
  }, [financialSector]);

  // ─── HOOK 2: Typewriter Description ───
  useEffect(() => {
    if (!financialSector) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!descRef.current) return;

    const product = financialSector.products[activeIndex];
    if (!product) return;

    const split = new SplitType(descRef.current, { types: "chars" });

    gsap.fromTo(
      split.chars,
      { opacity: 0, y: 10, filter: "blur(4px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        stagger: 0.015,
        duration: 0.4,
        ease: "power2.out",
      },
    );

    return () => {
      split.revert();
    };
  }, [activeIndex, financialSector]);

  if (!financialSector) return null;
  const activeProduct = financialSector.products[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="financial"
      className="relative h-screen w-full overflow-hidden bg-background"
      aria-label="Financial Solutions"
    >
      <div className="mx-auto grid h-full max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-24">
        
        {/* ─── LEFT SIDE: Narrative ─── */}
        <div className="flex flex-col justify-center md:col-span-6 z-10">
          <h2
            ref={titleRef}
            className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.05] tracking-tight text-foreground"
          >
            {financialSector.title.trim()}
          </h2>

          <p
            ref={taglineRef}
            className="mt-6 max-w-md text-[clamp(1rem,1.5vw,1.25rem)] text-foreground/60 font-light"
          >
            {financialSector.tagline.trim()}
          </p>

          <div className="mt-12 min-h-[120px]">
            {activeProduct && (
              <>
                <h3 className="mb-3 text-[clamp(1.5rem,3vw,2rem)] font-semibold text-primary">
                  {activeProduct.name.trim()}
                </h3>
                <p
                  ref={descRef}
                  className="text-[clamp(1rem,1.2vw,1.125rem)] text-foreground/80 leading-relaxed"
                  key={activeProduct.id}
                >
                  {activeProduct.description.trim()}
                </p>
                {activeProduct.slogan && (
                  <p className="mt-4 text-sm italic text-accent font-mono">
                    &quot;{activeProduct.slogan.trim()}&quot;
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {/* ─── RIGHT SIDE: 3D Spatial Carousel ─── */}
        <div className="flex items-center justify-center md:col-span-6">
          <div 
            className="relative h-[350px] w-[350px]"
            style={{ perspective: "1200px" }}
          >
            {financialSector.products.map((product, index) => (
              <div
                key={product.id}
                ref={(el) => { iconRefs.current[index] = el; }}
                className="absolute left-1/2 top-1/2 -ml-14 -mt-14 w-28 h-28"
                style={{ transformStyle: "preserve-3d" }}
                aria-label={product.name.trim()}
              >
                <FinancialPrism icon={product.icon} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 3D Holographic Glass Slab Component (Financial Edition) ───
function FinancialPrism({ icon }: { icon: string }) {
  const glowColor = "hsl(210 100% 55%)"; // Premium Fintech Blue
  
  return (
    <div className="relative w-full h-full rotate-45" style={{ transformStyle: "preserve-3d" }}>
      
      {/* 1. Deep Aura / Volumetric Shadow */}
      <div 
        className="absolute inset-0 rounded-2xl blur-3xl opacity-30 -z-10"
        style={{ 
          backgroundColor: glowColor,
          transform: "translateZ(-60px) scale(1.5)" 
        }} 
      />
      
      {/* 2. Back Glass Face */}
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