"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { services } from "@/data/content";
import { DynamicIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

// 3D Spatial Coordinates: X-Axis Fan Spread
const STACK_STATES = [
  { x: 0, z: 0, scale: 1, opacity: 1, filter: "blur(0px)", zIndex: 40, rotateZ: 0 },       // Front (Active)
  { x: 50, z: -60, scale: 0.95, opacity: 0.7, filter: "blur(2px)", zIndex: 30, rotateZ: 3 },  // Back 1
  { x: 100, z: -120, scale: 0.90, opacity: 0.5, filter: "blur(4px)", zIndex: 20, rotateZ: 6 },  // Back 2
  { x: 150, z: -180, scale: 0.85, opacity: 0.3, filter: "blur(6px)", zIndex: 10, rotateZ: 9 },  // Back 3
];

export function ServicesStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);

  // ─── HOOK 1: Zentry Header & Section Pin ───
  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const tagline = taglineRef.current;

    if (!section || !title || !tagline) return;

    const ctx = gsap.context(() => {
      const titleSplit = new SplitType(title, { types: "words" });
      const taglineSplit = new SplitType(tagline, { types: "words" });

      const wrapWordsInMasks = (words: HTMLElement[]) => {
        words.forEach((word) => {
          const mask = document.createElement("span");
          mask.style.display = "inline-block";
          mask.style.overflow = "hidden";
          mask.style.verticalAlign = "bottom";
          mask.style.paddingBottom = "0.1em";
          mask.style.margin = "0 0.15em";
          word.parentNode?.insertBefore(mask, word);
          mask.appendChild(word);
        });
      };

      wrapWordsInMasks(titleSplit.words as HTMLElement[]);
      wrapWordsInMasks(taglineSplit.words as HTMLElement[]);

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!prefersReducedMotion) {
        gsap.set([titleSplit.words, taglineSplit.words], {
          rotateX: -90, yPercent: 100, transformOrigin: "center bottom", willChange: "transform",
        });

        gsap.to([titleSplit.words, taglineSplit.words], {
          rotateX: 0, yPercent: 0, stagger: 0.04, duration: 1.2, ease: "power4.out",
          scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none reverse" },
        });
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=100%",
        pin: true,
      });

      return () => {
        titleSplit.revert();
        taglineSplit.revert();
      };
    }, section);

    return () => ctx.revert();
  }, []);

  // ─── HOOK 2: Initial 3D States (Desktop Only) ───
  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];

    if (isDesktop && !prefersReducedMotion) {
      cards.forEach((card, index) => {
        gsap.set(card, STACK_STATES[index]);
      });
    } else {
      cards.forEach((card) => {
        gsap.set(card, { clearProps: "all" });
      });
    }
  }, []);

  // ─── HOOK 3: 3D Stack Hover Interaction ───
  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isDesktop || prefersReducedMotion) return;

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];

    cards.forEach((card, index) => {
      const stackPos = (index - activeIndex + services.length) % services.length;

      gsap.to(card, {
        ...STACK_STATES[stackPos],
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });
    });
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative h-screen w-full overflow-hidden bg-background"
      aria-label="Professional Services"
    >
      <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6">

        {/* ─── TOP CENTER: Zentry Header ─── */}
        <div className="flex flex-col items-center gap-4 mb-12 md:mb-16 text-center z-50 relative">
          <h2
            ref={titleRef}
            className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-foreground"
          >
            Professional Services
          </h2>
          <p
            ref={taglineRef}
            className="max-w-xl text-[clamp(1rem,1.5vw,1.25rem)] text-foreground/60 font-light"
          >
            Engineering excellence, delivered. We build, design, and scale your digital infrastructure with precision.
          </p>
        </div>

        {/* ─── 3D PERSPECTIVE STAGE ─── */}
        <div
          className="relative w-full max-w-3xl h-[400px] md:h-[440px] flex flex-col items-center md:block"
          style={{ perspective: "1200px" }}
        >
          {services.map((service, index) => (
            <div
              key={service.id.trim()}
              ref={(el) => { cardRefs.current[index] = el; }}
              onMouseEnter={() => setActiveIndex(index)}
              className={cn(
                "w-full max-w-md",
                "flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10",
                "backdrop-blur-md shadow-2xl shadow-black/50",
                "cursor-pointer transition-colors duration-300 hover:border-white/20",
                // Mobile: vertical stack | Desktop: absolute 3D fan
                "relative mb-6 md:absolute md:left-1/2 md:-ml-[192px] md:mb-0"
              )}
              style={{ transformStyle: "preserve-3d", transformOrigin: "bottom left" }}
              aria-label={service.title.trim()}
            >
              {/* Icon */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <DynamicIcon name={service.icon.trim()} className="h-7 w-7" />
              </div>

              {/* Text */}
              <div>
                <h3 className="mb-2 text-xl font-bold text-foreground md:text-2xl">
                  {service.title.trim()}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed md:text-base">
                  {service.description.trim()}
                </p>
              </div>

              {/* Glass Reflection Overlay */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
            </div>
          ))}
        </div>

        {/* ─── X-Axis Dot Indicators ─── */}
        <div className="flex gap-3 mt-8 z-50 relative">
          {services.map((service, index) => (
            <button
              key={service.id.trim()}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                activeIndex === index
                  ? "w-8 bg-primary"
                  : "w-3 bg-foreground/20 hover:bg-foreground/40"
              )}
              aria-label={`View ${service.title.trim()}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}