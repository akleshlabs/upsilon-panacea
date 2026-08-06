'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { Section } from '@/components/Section/Section';
import { DataIcon } from '@/lib/utils/icons';
import { ECOSYSTEMS } from '@/lib/data/ecosystems';
import { ATLAS_PAIRS } from '../data/atlas';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

/* Product name -> icon key, resolved from the CONTENT.md ecosystems dataset. */
const PRODUCT_ICON: Record<string, string> = {};
for (const eco of ECOSYSTEMS) {
  for (const product of eco.products) {
    PRODUCT_ICON[product.name] = product.icon;
  }
}

/* Each solution node carries the icon of its ecosystem's flagship product. */
const PAIR_ICONS: string[] = ATLAS_PAIRS.map((pair) => PRODUCT_ICON[pair.products[0]] ?? 'Zap');

/* Node rows sit at exact quartile positions (12.5 / 37.5 / 62.5 / 87.5%)
   so the selector column's four equal rows align with the map rows. */
const NODE_Y = [75, 225, 375, 525];
const HUB = { x: 480, y: 300 };
const ORIGIN_X = 30;
const SOLUTION_X = 920;

function pathFor(index: number): string {
  const y = NODE_Y[index];
  return `M ${ORIGIN_X} ${y} C 240 ${y}, 320 ${HUB.y}, ${HUB.x} ${HUB.y} C 640 ${HUB.y}, 720 ${y}, ${SOLUTION_X} ${y}`;
}

export function SolutionAtlas() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(ATLAS_PAIRS[0].id);

  const activeIndex = Math.max(
    0,
    ATLAS_PAIRS.findIndex((pair) => pair.id === activeId),
  );
  const active = ATLAS_PAIRS[activeIndex];

  /* Scroll-bound skeleton draw. Lightweight stroke-dashoffset only, no redraw
     loops, per SKILL.md section 3. */
  useEffect(() => {
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      const skeletonPaths = gsap.utils.toArray<SVGPathElement>('[data-atlas-skeleton]');
      skeletonPaths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 0.6,
          },
        })
        .to(skeletonPaths, { strokeDashoffset: 0, stagger: 0.15, ease: 'none' });

      gsap.set('[data-atlas-node]', { autoAlpha: 0 });
      gsap
        .timeline({
          scrollTrigger: { trigger: scope, start: 'top 70%', once: true },
        })
        .to('[data-atlas-node]', { autoAlpha: 1, stagger: 0.06, duration: 0.5, ease: 'power2.out' });
    }, scope);

    return () => ctx.revert();
  }, [prefersReduced]);

  /* Selection highlight. Runs only when the active pair changes, never on
     scroll, so there is no continuous computation. */
  useEffect(() => {
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    gsap.killTweensOf('[data-atlas-highlight]');
    const paths = scope.querySelectorAll<SVGPathElement>('[data-atlas-highlight]');

    paths.forEach((path, index) => {
      if (index === activeIndex) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, autoAlpha: 1 });
        gsap.to(path, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' });
      } else {
        gsap.set(path, { autoAlpha: 0 });
      }
    });
  }, [activeIndex, prefersReduced]);

  return (
    <Section id="atlas" tone="dark" label="The Remedy Map" className="overflow-hidden">
      <div ref={scopeRef} className="min-w-0">
        <h2 className="mt-8 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em]">
          The Solution Atlas
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
          Select a systemic market problem to observe the explicit technical infrastructure response
          engineered by Upsilon Panacea.
        </p>

        {/* Columns stretch to equal height. The selector stack divides into
            four equal rows that align with the four map rows. */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex flex-col lg:grid lg:h-full lg:grid-rows-4">
              {ATLAS_PAIRS.map((pair) => {
                const isActive = pair.id === activeId;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => setActiveId(pair.id)}
                    aria-pressed={isActive}
                    className={cn(
                      'relative flex min-h-[76px] flex-col justify-center gap-1.5 px-6 py-4 text-left transition-colors duration-200',
                      isActive ? 'bg-white/[0.05]' : 'hover:bg-white/[0.03]',
                    )}
                  >
                    {isActive ? (
                      <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] bg-brand" />
                    ) : null}
                    <span
                      className={cn(
                        'label-micro transition-colors duration-200',
                        isActive ? 'text-brand-bright' : 'text-white/40',
                      )}
                    >
                      {pair.problemLabel}
                    </span>
                    <span
                      className={cn(
                        'text-sm leading-snug transition-colors duration-200',
                        isActive ? 'text-white' : 'text-white/60',
                      )}
                    >
                      {pair.problem}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact network: 960x600 viewBox capped at 720px rendered width.
              Row quartiles match the selector rows exactly. */}
          <div className="lg:col-span-8">
            <div className="mx-auto w-full max-w-[720px]">
              <svg
                viewBox="0 0 960 600"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Remedy map: each systemic problem routes through the Upsilon hub to an engineered solution."
                className="block h-auto w-full"
              >
                <g fill="none">
                  {ATLAS_PAIRS.map((pair, index) => (
                    <path
                      key={`skeleton-${pair.id}`}
                      d={pathFor(index)}
                      data-atlas-skeleton
                      strokeWidth={1.5}
                      className="stroke-white/20"
                    />
                  ))}

                  {ATLAS_PAIRS.map((pair, index) => (
                    <path
                      key={`highlight-${pair.id}`}
                      d={pathFor(index)}
                      data-atlas-highlight
                      strokeWidth={2.5}
                      className={cn(
                        'stroke-brand',
                        prefersReduced ? (index === activeIndex ? 'opacity-100' : 'opacity-0') : 'opacity-0',
                      )}
                    />
                  ))}
                </g>

                {/* Central Upsilon hub */}
                <circle cx={HUB.x} cy={HUB.y} r={44} data-atlas-node className="fill-brand/15" />
                <circle cx={HUB.x} cy={HUB.y} r={24} data-atlas-node className="fill-brand" />
                <text
                  x={HUB.x}
                  y={HUB.y + 7}
                  textAnchor="middle"
                  fontSize={22}
                  aria-hidden="true"
                  className="fill-black font-display font-bold"
                >
                  U
                </text>

                {/* Origin dots and icon solution nodes */}
                {ATLAS_PAIRS.map((pair, index) => {
                  const isActive = activeIndex === index;
                  const iconSize = isActive ? 40 : 30;

                  return (
                    <g key={`nodes-${pair.id}`}>
                      <circle
                        cx={ORIGIN_X}
                        cy={NODE_Y[index]}
                        r={8}
                        data-atlas-node
                        className={isActive ? 'fill-brand-bright' : 'fill-white/40'}
                      />

                      {/* Solution pad */}
                      <circle
                        cx={SOLUTION_X}
                        cy={NODE_Y[index]}
                        r={isActive ? 34 : 26}
                        data-atlas-node
                        className={isActive ? 'fill-brand/15' : 'fill-white/[0.06]'}
                      />

                      {/* Solution icon: flagship product glyph, rendered as a
                          nested SVG positioned at the node center */}
                      <DataIcon
                        name={PAIR_ICONS[index]}
                        x={SOLUTION_X - iconSize / 2}
                        y={NODE_Y[index] - iconSize / 2}
                        width={iconSize}
                        height={iconSize}
                        data-atlas-node
                        className={isActive ? 'text-brand-bright' : 'text-white/40'}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Engineered response detail */}
        <div className="mt-12 min-h-[190px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="grid gap-8 md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <p className="label-micro text-white/40">Systemic Problem</p>
                <p className="mt-3 text-lg leading-relaxed text-white/80">{active.problem}</p>
              </div>
              <div className="md:col-span-7">
                <p className="label-micro text-brand-bright">Engineered Response</p>
                <p className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">
                  {active.solution}
                </p>
                <p className="mt-3 leading-relaxed text-white/60">{active.response}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {active.products.map((productName) => (
                    <span
                      key={productName}
                      className="flex min-h-11 items-center gap-2 bg-white/10 px-4 text-white"
                    >
                      <DataIcon name={PRODUCT_ICON[productName]} className="size-4 text-brand-bright" />
                      <span className="label-micro">{productName}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}