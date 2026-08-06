'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERTISE } from '@/lib/data/expertise';
import { DataIcon } from '@/lib/utils/icons';
import { Section, SectionLabel } from '@/components/Section/Section';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

/*
  CONTENT.md 2.7 loop. Rendered as an editorial index ledger rather than
  a card grid, honoring the SKILL.md symmetrical-grid ban.
  Phase B.6: per-row entrances alternate direction to match the staggered
  row offsets, and the three columns cascade within each row.
*/

export function Expertise() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    /* Reduced motion: static layout, nothing hidden. */
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      /* Section header entrance */
      gsap.set('[data-exp-label]', { x: -24, autoAlpha: 0 });
      gsap.set('[data-exp-heading]', { y: 50, autoAlpha: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top 80%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .to('[data-exp-label]', { x: 0, autoAlpha: 1, duration: 0.6 })
        .to('[data-exp-heading]', { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power4.out' }, '-=0.3');

      /* Ledger row entrances. Each row owns its trigger so reveals fire
         exactly when that row arrives. Slide direction alternates to echo
         the staggered layout, and columns cascade inside the row. */
      const rows = gsap.utils.toArray<HTMLElement>('[data-exp-row]');

      rows.forEach((row, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        const items = row.querySelectorAll<HTMLElement>('[data-exp-item]');

        gsap.set(items, { x: 40 * direction, autoAlpha: 0 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true,
            },
            defaults: { ease: 'power3.out' },
          })
          .to(items, {
            x: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.1,
            /* Hand rows back to pure CSS once settled so hover states are
               never blocked by leftover inline transforms. */
            clearProps: 'transform',
          });
      });
    }, scope);

    /* Recalibrate trigger positions after fonts and images settle. */
    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    /* overflow-hidden fence: alternating row slides can overshoot the
       container edge mid-animation. */
    <Section id="expertise" tone="light" className="overflow-hidden">
      <div ref={scopeRef}>
        <div data-exp-label>
          <SectionLabel className="text-black/60">Professional Expertise</SectionLabel>
        </div>

        <h2
          data-exp-heading
          className="mt-8 max-w-3xl font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        >
          Engineering standards, institutional grade.
        </h2>

        <div className="mt-16">
          {EXPERTISE.map((service, index) => (
            <div
              key={service.id}
              data-exp-row
              className={cn(
                'group grid items-center gap-5 py-9 md:grid-cols-12 md:gap-8',
                index % 2 === 1 && 'md:pl-[6%]',
              )}
            >
              <div data-exp-item className="flex items-center gap-5 md:col-span-2">
                <span aria-hidden="true" className="label-micro text-black/40">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="grid size-12 place-items-center bg-black text-brand-bright transition-colors duration-200 group-hover:bg-brand group-hover:text-black">
                  <DataIcon name={service.icon} className="size-6" aria-hidden="true" />
                </span>
              </div>

              <h3
                data-exp-item
                className="font-display text-2xl font-bold tracking-tight transition-colors duration-200 group-hover:text-brand-deep md:col-span-6 md:text-4xl"
              >
                {service.title}
              </h3>

              <p data-exp-item className="text-black/60 md:col-span-4 md:text-lg">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}