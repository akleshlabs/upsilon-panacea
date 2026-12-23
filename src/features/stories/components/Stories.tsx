'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/data/caseStudies';
import { Section, SectionLabel } from '@/components/Section/Section';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

/*
  DESIGN.md 3.4: asymmetric editorial cards shifting along the horizontal
  axis with continuous smooth movement.

  Breakpoint split:
  - Below xl the cards overflow the viewport, so the rail stays a native
    snap-scroll container and GSAP never transforms the cards. Touch
    scrolling remains deadzone-free.
  - At xl+ the cards fit, the rail stops scrolling, and a scroll-scrub
    drift moves each card at a different speed for asymmetric motion.
    Transform-only, no redraws, no clearProps while the scrub owns x.
*/

const CARD_SKINS = ['bg-white text-black', 'bg-brand text-black'] as const;

const CARD_WIDTHS = [
  'w-[80vw] md:w-[540px] xl:w-[460px]',
  'w-[88vw] md:w-[660px] xl:w-[550px]',
] as const;

export function Stories() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    /* Reduced motion: static staggered layout, native rail intact. */
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      /* Entrance reveal */
      gsap.set('[data-stories-label]', { x: -24, autoAlpha: 0 });
      gsap.set('[data-stories-heading]', { y: 50, autoAlpha: 0 });
      gsap.set('[data-story-card]', { y: 60, autoAlpha: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top 75%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .to('[data-stories-label]', { x: 0, autoAlpha: 1, duration: 0.6 })
        .to('[data-stories-heading]', { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power4.out' }, '-=0.3')
        .to('[data-story-card]', { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.15 }, '-=0.4');
    }, scope);

    /* Horizontal drift, xl and above only, where the rail does not scroll.
       Each card travels a different distance over the same section pass,
       producing the asymmetric continuous shift from DESIGN.md 3.4. */
    const mm = gsap.matchMedia(scope);
    mm.add('(min-width: 1280px)', () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
        .fromTo('[data-story-card="0"]', { x: 60 }, { x: -40, ease: 'none' }, 0)
        .fromTo('[data-story-card="1"]', { x: 10 }, { x: -90, ease: 'none' }, 0);
    });

    /* Recalibrate trigger positions after fonts and images settle. */
    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    /* overflow-hidden fence for the drift extremes */
    <Section id="stories" tone="dark" className="overflow-hidden">
      <div ref={scopeRef}>
        <div data-stories-label>
          <SectionLabel className="text-white/60">Field Evidence</SectionLabel>
        </div>

        <h2
          data-stories-heading
          className="mt-8 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-[-0.03em]"
        >
          Ecosystems in Action
        </h2>

        {/* items-start lets the second card sit lower for the staggered
            editorial composition. Native snap rail below xl. */}
        <div className="-mx-5 mt-14 flex snap-x snap-mandatory items-start gap-6 lg:overflow-hidden overflow-x-auto px-5 pb-8 md:-mx-8 md:gap-10 md:px-8">
          {CASE_STUDIES.map((study, index) => (
            <article
              key={study.id}
              data-story-card={index}
              data-cursor-theme="invert"
              className={cn(
                'flex shrink-0 snap-center flex-col gap-8 p-8 will-change-transform md:p-12',
                CARD_WIDTHS[index % CARD_WIDTHS.length],
                CARD_SKINS[index % CARD_SKINS.length],
                index === 1 && 'lg:mt-16',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="label-micro text-black/60">{study.id}</span>
                <ArrowUpRight className="size-6" aria-hidden="true" />
              </div>

              <p className="font-display text-4xl font-bold tracking-[-0.03em] md:text-6xl">
                {study.metric}
              </p>

              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                  {study.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-black/70">{study.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}