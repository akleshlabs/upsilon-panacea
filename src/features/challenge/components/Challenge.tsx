'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Section, SectionLabel } from '@/components/Section/Section';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/* Headline sourced verbatim from CONTENT.md 2.3. */
const HEADING = 'Single-sector software cannot fix complex distributed landscapes.';
const HEADING_WORDS = HEADING.split(' ');

/* Flip to true for one debugging round: draws ScrollTrigger start/end
   markers and logs the animation lifecycle to the console. */
const DEBUG = false;

export function Challenge() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (DEBUG) {
      console.log('[Challenge] effect mounted. reduced motion:', prefersReduced);
    }

    /* Reduced-motion users get the untouched static layout. */
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-challenge="word"]');

      /* Explicit initial states via set(): content is only hidden once
         JavaScript is confirmed alive. Server render stays intact. */
      gsap.set('[data-challenge="label"]', { x: -24, autoAlpha: 0 });
      gsap.set(words, { yPercent: 120 });
      gsap.set('[data-challenge="copy"]', { y: 40, autoAlpha: 0 });

      /* Entrance: single-fire staggered editorial reveal */
      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top 78%',
            once: true,
            markers: DEBUG,
            onEnter: () => {
              if (DEBUG) console.log('[Challenge] entrance trigger entered');
            },
          },
          defaults: { ease: 'power4.out' },
        })
        .to('[data-challenge="label"]', { x: 0, autoAlpha: 1, duration: 0.6 })
        .to(words, { yPercent: 0, duration: 0.9, stagger: 0.06 }, '-=0.3')
        .to('[data-challenge="copy"]', { y: 0, autoAlpha: 1, duration: 0.8 }, '-=0.5');

      /* Watermark parallax: full scrub through the section */
      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
            markers: DEBUG,
          },
        })
        .fromTo(
          '[data-challenge="watermark"]',
          { yPercent: 12, rotate: -4 },
          { yPercent: -12, rotate: 2, ease: 'none' },
        );
    }, scopeRef);

    /* Recalibrate trigger positions after fonts and images settle.
       Covers the case where this effect mounts after window load. */
    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <Section id="challenge" tone="light" className="py-28 md:py-40">
      <div ref={scopeRef} className="relative">
        <span
          aria-hidden="true"
          data-challenge="watermark"
          className="pointer-events-none absolute -right-16 -bottom-24 font-display text-[18rem] leading-none font-bold text-brand/15 select-none will-change-transform md:text-[26rem]"
        >
          Y
        </span>

        <div data-challenge="label">
          <SectionLabel className="text-black/60">The Local Friction</SectionLabel>
        </div>

        <div className="relative mt-10 grid gap-12 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em] lg:col-span-8">
            {HEADING_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top"
              >
                <span data-challenge="word" className="inline-block will-change-transform">
                  {word}
                  {index < HEADING_WORDS.length - 1 ? '\u00A0' : ''}
                </span>
              </span>
            ))}
          </h2>
          <div className="flex items-end lg:col-span-4">
            <p data-challenge="copy" className="max-w-md text-lg leading-relaxed text-black/60">
              Nepali businesses encounter fragmentation across transit, trade, and transactions daily.
              We break down these structural silos by designing integrated digital environments that
              speak to each other seamlessly.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}