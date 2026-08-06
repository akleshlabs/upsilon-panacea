'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { Container } from '@/components/Container/Container';
import { SectionLabel } from '@/components/Section/Section';
import { Button } from '@/components/Button/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMagnetic } from '@/hooks/useMagnetic';
import { onSplashComplete } from '@/lib/utils/splashComplete';
import type { HeroAction, HeroStat } from '../types/hero.types';

gsap.registerPlugin(ScrollTrigger);

const ACTIONS: HeroAction[] = [
  { label: 'Get Started', href: '/contact', variant: 'primary' },
  { label: 'Explore Ecosystems', href: '#ecosystems', variant: 'frosted' },
];

const STATS: HeroStat[] = [
  { value: '45%', label: 'TRANSIT FRICTION CUT' },
  { value: '120k+', label: 'FARMERS CONNECTED' },
  { value: '11', label: 'LIVE PRODUCTS' },
];

/*
  Phase B.1 conversion.
  Entrance gate: deterministic completion signal from the Splash module.
  Magnetic pull consumes the tuple signature of useMagnetic via array
  destructuring, which satisfies the React Compiler.
*/
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [primaryRef, primaryX, primaryY, primaryMove, primaryLeave] = useMagnetic(0.3);
  const [secondaryRef, secondaryX, secondaryY, secondaryMove, secondaryLeave] = useMagnetic(0.22);

  useEffect(() => {
    /* SKILL.md pre-flight: reduced motion users get immediate static visibility. */
    if (prefersReduced) {
      gsap.set('[data-hero]', { autoAlpha: 1, y: 0, rotateX: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      /* Initial states, applied while the splash covers the viewport
         on first visits, or before the entrance fires on reloads. */
      gsap.set('[data-hero="rig"]', { y: 80, autoAlpha: 0 });
      gsap.set('[data-hero="label"]', { y: 24, autoAlpha: 0 });
      gsap.set('[data-hero="headline"]', { y: 56, autoAlpha: 0 });
      gsap.set('[data-hero="sub"]', { y: 32, autoAlpha: 0 });
      gsap.set('[data-hero="cta"]', { y: 24, autoAlpha: 0 });
      gsap.set('[data-hero="hint"]', { autoAlpha: 0 });

      /* Multi-plane scroll parallax, bound to Lenis-driven scrolling */
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
        .to('[data-hero="leak"]', { y: 90, ease: 'none' }, 0)
        .to('[data-hero="watermark"]', { y: 60, ease: 'none' }, 0)
        .to(
          '[data-hero="main"]',
          { y: -70, rotateX: 4, transformPerspective: 1200, ease: 'none' },
          0,
        )
        .to('[data-hero="shadow"]', { scaleX: 0.78, opacity: 0.3, ease: 'none' }, 0)
        .to('[data-hero="fg-a"]', { y: -170, ease: 'none' }, 0)
        .to('[data-hero="fg-b"]', { y: -120, ease: 'none' }, 0);

      /* Organic light-leak breathing loop */
      gsap.to('[data-hero="glow"]', {
        scale: 1.08,
        opacity: 0.85,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    let started = false;
    const startEntrance = () => {
      if (started) return;
      started = true;

      ctx.add(() => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .to('[data-hero="rig"]', { y: 0, autoAlpha: 1, duration: 1.2, ease: 'power4.out' }, 0.1)
          .to('[data-hero="label"]', { y: 0, autoAlpha: 1, duration: 0.8 }, 0.15)
          .to('[data-hero="headline"]', { y: 0, autoAlpha: 1, duration: 1 }, 0.3)
          .to('[data-hero="sub"]', { y: 0, autoAlpha: 1, duration: 0.8 }, 0.55)
          .to('[data-hero="cta"]', { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 }, 0.75)
          .to('[data-hero="hint"]', { autoAlpha: 1, duration: 0.6 }, 1.05);
      });
    };

    /* Deterministic gate. On a session-skipped reload the flag is already
       set, so this fires synchronously and the Hero animates on load
       without waiting for any event or timer. */
    const unsubscribe = onSplashComplete(startEntrance);
    const fallback = window.setTimeout(startEntrance, 5000);

    return () => {
      unsubscribe();
      window.clearTimeout(fallback);
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-black pt-36 pb-24 md:pt-44 md:pb-32"
    >
      {/* Organic light-leak backdrop */}
      <div
        aria-hidden="true"
        data-hero="leak"
        className="layer-bg inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 78% 22%, oklch(0.78 0.17 55 / 0.22), transparent 55%), radial-gradient(circle at 8% 90%, oklch(0.72 0.19 45 / 0.12), transparent 45%)',
        }}
      />
      {/* Upsilon watermark: the bifurcation glyph from DESIGN.md 1.1 */}
      <span
        aria-hidden="true"
        data-hero="watermark"
        className="pointer-events-none absolute -left-10 bottom-0 font-display text-[16rem] leading-none font-bold text-white/[0.04] select-none md:text-[24rem]"
      >
        Y
      </span>

      <Container className="relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div data-hero="label">
            <SectionLabel className="text-white/70">Organic Digitalism · Nepal</SectionLabel>
          </div>

          <h1
            data-hero="headline"
            className="mt-8 font-display text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.04em]"
          >
            The Interface of <span className="text-brand">Choice</span> and{' '}
            <span className="text-brand">Remedy</span>.
          </h1>

          <p data-hero="sub" className="mt-8 max-w-xl text-lg leading-relaxed text-white/60">
            Navigating complex digital infrastructure with human-centric engineering. We transform
            structural challenges into universal solutions across Nepal’s core sectors.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {ACTIONS.map((action, index) => {
              const isPrimary = index === 0;
              return (
                <motion.div
                  key={action.label}
                  data-hero="cta"
                  ref={isPrimary ? primaryRef : secondaryRef}
                  onMouseMove={isPrimary ? primaryMove : secondaryMove}
                  onMouseLeave={isPrimary ? primaryLeave : secondaryLeave}
                  style={{
                    x: isPrimary ? primaryX : secondaryX,
                    y: isPrimary ? primaryY : secondaryY,
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Button href={action.href} variant={action.variant} size="lg">
                    {action.label}
                  </Button>
                </motion.div>
              );
            })}
          </div>

          <p data-hero="hint" className="label-micro mt-16 flex items-center gap-3 text-white/40">
            <ArrowDown className="size-4" aria-hidden="true" />
            Scroll to descend
          </p>
        </div>

        {/* Multi-plane rig: Phase A stand-ins now scroll-bound */}
        <div data-hero="rig" className="relative h-[420px] lg:col-span-5 md:h-[560px]" aria-hidden="true">
          <div
            data-hero="glow"
            className="layer-bg inset-0"
            style={{
              backgroundImage:
                'radial-gradient(closest-side at 50% 45%, oklch(0.78 0.17 55 / 0.3), transparent 75%)',
              filter: 'blur(48px)',
            }}
          />

          {/* SKILL.md 4: separate ambient shadow wrapper, inverse scaling */}
          <div
            data-hero="shadow"
            className="absolute bottom-[4%] left-1/2 h-10 w-[64%] -translate-x-1/2 bg-black/70 opacity-70 blur-2xl"
          />

          <div
            data-hero="main"
            className="layer-main top-1/2 left-1/2 h-[80%] w-[78%] -translate-x-1/2 -translate-y-1/2 bg-[#050505]"
            style={{ boxShadow: '0 40px 120px -40px oklch(0.72 0.19 45 / 0.45)' }}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <div className="flex gap-2">
                <span className="size-1.5 rounded-full bg-white/25" />
                <span className="size-1.5 rounded-full bg-white/25" />
                <span className="size-1.5 rounded-full bg-white/25" />
              </div>
              <span className="label-micro text-white/50">Upsilon OS</span>
            </div>
            <div className="grid gap-3 px-6">
              <div className="h-2 w-3/4 bg-white/10" />
              <div className="h-2 w-1/2 bg-white/10" />
              <svg viewBox="0 0 300 80" className="mt-4 h-20 w-full">
                <polyline
                  points="0,62 40,54 80,58 120,38 160,44 200,22 240,30 300,8"
                  fill="none"
                  className="stroke-brand"
                  strokeWidth="2"
                />
              </svg>
              <div className="mt-2 grid grid-cols-3 gap-3">
                {STATS.map(({ value, label }) => (
                  <div key={label} className="bg-white/5 p-3">
                    <p className="font-display text-lg font-bold">{value}</p>
                    <p className="label-micro mt-1 text-white/40">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            data-hero="fg-a"
            className="layer-fg -right-3 top-[12%] rotate-6 bg-brand px-4 py-3 shadow-xl"
          >
            <span className="label-micro text-black">Live Settlement</span>
          </div>
          <div
            data-hero="fg-b"
            className="layer-fg -left-4 bottom-[14%] -rotate-3 bg-white px-4 py-3 shadow-2xl"
          >
            <span className="label-micro text-black">APINexus · OK</span>
          </div>
        </div>
      </Container>
    </section>
  );
}