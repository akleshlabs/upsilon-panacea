'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { Section, SectionLabel } from '@/components/Section/Section';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MAP_EDGES, MAP_NODES } from '../data/graph';
import type { MapEdge, MapNode } from '../types/connected-nepal.types';

gsap.registerPlugin(ScrollTrigger);

const NODE_BY_ID: Map<string, MapNode> = new Map(MAP_NODES.map((node) => [node.id, node]));

const ADJACENCY = new Map<string, { edges: string[]; nodes: string[] }>();
MAP_NODES.forEach((node) => ADJACENCY.set(node.id, { edges: [], nodes: [] }));
MAP_EDGES.forEach((edge) => {
  ADJACENCY.get(edge.from)?.edges.push(edge.id);
  ADJACENCY.get(edge.from)?.nodes.push(edge.to);
  ADJACENCY.get(edge.to)?.edges.push(edge.id);
  ADJACENCY.get(edge.to)?.nodes.push(edge.from);
});

const KIND_LABEL: Record<MapNode['kind'], string> = {
  core: 'Core Gateway',
  hub: 'Ecosystem Hub',
  product: 'Product Node',
};

const EDGE_STYLE: Record<MapEdge['kind'], string> = {
  backbone: 'stroke-white/30',
  branch: 'stroke-white/15',
  cross: 'stroke-brand',
};

const EDGE_WIDTH: Record<MapEdge['kind'], number> = {
  backbone: 2,
  branch: 1.5,
  cross: 2,
};

function edgePath(edge: MapEdge): string {
  const from = NODE_BY_ID.get(edge.from);
  const to = NODE_BY_ID.get(edge.to);
  if (!from || !to) return '';

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const bend = Math.min(42, length * 0.18);
  const cx = (from.x + to.x) / 2 + (-dy / length) * bend;
  const cy = (from.y + to.y) / 2 + (dx / length) * bend;

  return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
}

function nodeFill(node: MapNode, activeId: string | null, linkedNodeIds: Set<string>): string {
  if (node.kind === 'core') {
    if (!activeId || activeId === 'apinexus' || linkedNodeIds.has('apinexus')) return 'fill-brand';
    return 'fill-brand/40';
  }
  if (!activeId) return node.kind === 'hub' ? 'fill-white' : 'fill-white/40';
  if (node.id === activeId) return 'fill-brand';
  if (linkedNodeIds.has(node.id)) return node.kind === 'hub' ? 'fill-white' : 'fill-brand-bright';
  return node.kind === 'hub' ? 'fill-white/30' : 'fill-white/15';
}

function nodeLabelFill(node: MapNode, activeId: string | null, linkedNodeIds: Set<string>): string {
  if (!activeId) {
    if (node.kind === 'core') return 'fill-brand';
    return node.kind === 'hub' ? 'fill-white' : 'fill-white/55';
  }
  const linked = node.id === activeId || linkedNodeIds.has(node.id);
  if (node.kind === 'core') return linked ? 'fill-brand' : 'fill-brand/40';
  if (!linked) return 'fill-white/20';
  return node.id === activeId ? 'fill-brand' : 'fill-white';
}

export function ConnectedNepal() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeNode = activeId ? NODE_BY_ID.get(activeId) ?? null : null;
  const activeLinks = activeId ? ADJACENCY.get(activeId) : undefined;
  const linkedNodeIds = new Set(activeLinks?.nodes ?? []);
  const linkedEdgeIds = new Set(activeLinks?.edges ?? []);

  const toggleNode = (id: string) => {
    setActiveId((previous) => (previous === id ? null : id));
  };

  useEffect(() => {
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      const drawPaths = gsap.utils.toArray<SVGPathElement>('[data-edge-draw]');
      drawPaths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap.set('[data-edge-fade]', { autoAlpha: 0 });
      gsap.set('[data-node-glyph]', { scale: 0, transformOrigin: '50% 50%' });
      gsap.set('[data-node-label]', { autoAlpha: 0 });

      const entrance = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: 'top 72%',
          once: true,
        },
      });

      entrance
        .to('[data-edge-draw="backbone"]', {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.12,
          ease: 'power2.inOut',
        }, 0)
        .to('[data-node-glyph="core"]', { scale: 1, duration: 0.6, ease: 'back.out(2.2)' }, 0.4)
        .to('[data-node-label="core"]', { autoAlpha: 1, duration: 0.5 }, 0.7)
        .to('[data-edge-draw="branch"]', {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.05,
          ease: 'power2.out',
        }, 0.7)
        .to('[data-node-glyph="hub"]', {
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'back.out(2.2)',
        }, 0.9)
        .to('[data-node-glyph="product"]', {
          scale: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'back.out(2)',
        }, 1.25)
        .to('[data-node-label="hub"], [data-node-label="product"]', {
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.03,
        }, 1.35)
        .to('[data-edge-fade]', { autoAlpha: 1, duration: 0.7, stagger: 0.1 }, 1.6);

      /* No scroll-scrub rig parallax. The rig lives inside a horizontal
         scroll rail, and translating or rotateX-tilting it there creates
         scrollbars and wheel dead zones. Entrance choreography carries
         this section's motion instead. */
    }, scope);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <Section id="vision" tone="dark" label="The Macro Vision" className="overflow-hidden">
      <div ref={scopeRef} className="min-w-0">
        {/* Heading uses normal margins now. The previous negative margins
            collapsed into the description and caused congestion. */}
        <h2 className="mt-8 max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em]">
          A Connected Digital Future for Nepal.
        </h2>

        <p className="mt-6 mb-12 max-w-2xl text-lg leading-relaxed text-white/60">
          Tap nodes to see how financial networks, supply lines, and data infrastructure weave together
          into an organic operational network.
        </p>

        {/* Size control: max-w caps the rendered map. Lower this number to
            shrink it further. The viewBox stays 1200x760 for coordinate
            integrity; the SVG scales with this container.
            data-lenis-prevent has been removed so Lenis keeps owning the
            wheel and the page no longer freezes over the map. */}
        <div className="mx-auto w-full max-w-[900px]">
          <div className="w-full min-w-0 overflow-x-auto overflow-y-hidden pb-4">
            <div className="min-w-[880px]">
              <svg
                viewBox="0 0 1200 760"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Network map of the Upsilon Panacea platform: the APINexus gateway connects four ecosystem hubs and eleven products."
                className="block aspect-[1200/760] h-auto w-full max-w-full overflow-hidden"
              >
                <g fill="none">
                  {MAP_EDGES.map((edge) => {
                    const linked = activeId !== null && linkedEdgeIds.has(edge.id);
                    const strokeClass = activeId === null
                      ? EDGE_STYLE[edge.kind]
                      : linked
                        ? 'stroke-brand'
                        : 'stroke-white/10';
                    const width = linked ? EDGE_WIDTH[edge.kind] + 1 : EDGE_WIDTH[edge.kind];

                    if (edge.kind === 'cross') {
                      return (
                        <path
                          key={edge.id}
                          d={edgePath(edge)}
                          strokeWidth={width}
                          strokeDasharray="6 8"
                          data-edge-fade
                          className={strokeClass}
                        />
                      );
                    }

                    return (
                      <path
                        key={edge.id}
                        d={edgePath(edge)}
                        strokeWidth={width}
                        data-edge-draw={edge.kind}
                        className={strokeClass}
                      />
                    );
                  })}
                </g>

                {MAP_NODES.map((node) => {
                  const isActive = activeId === node.id;
                  const glyphRadius = node.kind === 'core' ? 30 : node.kind === 'hub' ? 20 : 11;

                  return (
                    <g key={node.id}>
                      {node.kind === 'core' ? (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={48}
                          data-node-glyph={node.kind}
                          className="fill-brand/15"
                        />
                      ) : null}

                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={glyphRadius}
                        data-node-glyph={node.kind}
                        className={nodeFill(node, activeId, linkedNodeIds)}
                      />

                      {isActive ? (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={glyphRadius + 10}
                          fill="none"
                          strokeWidth={1.5}
                          className="stroke-brand"
                        />
                      ) : null}

                      <text
                        x={node.x + (node.labelDx ?? 0)}
                        y={node.y + (node.labelDy ?? 0)}
                        textAnchor={node.anchor ?? 'start'}
                        fontSize={node.kind === 'core' ? 13 : node.kind === 'hub' ? 12 : 11}
                        letterSpacing="0.15em"
                        data-node-label={node.kind}
                        className={`${nodeLabelFill(node, activeId, linkedNodeIds)} font-mono uppercase ${
                          node.kind === 'hub' ? 'font-bold' : ''
                        }`}
                      >
                        {node.kind === 'core' ? `${node.label} Gateway` : node.label}
                      </text>

                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={30}
                        fill="transparent"
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        aria-label={`${node.label}: toggle dependency trace`}
                        className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-brand"
                        onClick={() => toggleNode(node.id)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            toggleNode(node.id);
                          }
                        }}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        <div aria-live="polite" className="mt-8 min-h-[104px]">
          <AnimatePresence mode="wait">
            {activeNode ? (
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex flex-wrap items-start gap-x-10 gap-y-5"
              >
                <div>
                  <p className="label-micro text-brand-bright">{KIND_LABEL[activeNode.kind]}</p>
                  <p className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">
                    {activeNode.label}
                  </p>
                  {activeNode.ecosystem ? (
                    <p className="label-micro mt-2 text-white/40">{activeNode.ecosystem} Stack</p>
                  ) : null}
                </div>

                <div>
                  <p className="label-micro text-white/50">Linked Dependencies</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(activeLinks?.nodes ?? []).map((linkedId) => {
                      const linkedNode = NODE_BY_ID.get(linkedId);
                      if (!linkedNode) return null;
                      return (
                        <button
                          key={linkedId}
                          type="button"
                          onClick={() => toggleNode(linkedId)}
                          className="label-micro min-h-11 bg-white/10 px-4 text-white transition-colors duration-200 hover:bg-brand hover:text-black"
                        >
                          {linkedNode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  aria-label="Clear node selection"
                  className="ml-auto grid size-11 place-items-center bg-white/10 transition-colors duration-200 hover:bg-brand hover:text-black"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </motion.div>
            ) : (
              <motion.p
                key="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="label-micro pt-4 text-white/40"
              >
                Select a node to trace system dependencies
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          <p className="label-micro flex items-center gap-3 text-white/60">
            <span aria-hidden="true" className="inline-block size-3 rounded-full bg-brand" />
            Core Gateway
          </p>
          <p className="label-micro flex items-center gap-3 text-white/60">
            <span aria-hidden="true" className="inline-block size-3 rounded-full bg-white" />
            Ecosystem Hub
          </p>
          <p className="label-micro flex items-center gap-3 text-white/60">
            <span aria-hidden="true" className="inline-block size-2.5 rounded-full bg-white/40" />
            Product Node
          </p>
          <p className="label-micro flex items-center gap-3 text-white/60">
            <svg width="28" height="6" viewBox="0 0 28 6" aria-hidden="true">
              <line x1="0" y1="3" x2="28" y2="3" strokeWidth="2" strokeDasharray="5 4" className="stroke-brand" />
            </svg>
            Cross-Sector Dependency
          </p>
        </div>
      </div>
    </Section>
  );
}