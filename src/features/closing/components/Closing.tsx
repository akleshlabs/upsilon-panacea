'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/Container/Container';
import { Button } from '@/components/Button/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMagnetic } from '@/hooks/useMagnetic';

gsap.registerPlugin(ScrollTrigger);

const LEAD_WORDS = ['Ready', 'to', 'orchestrate', 'your'];

export function Closing() {
  const scopeRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  
  // Array destructuring satisfies the React Compiler
  const [magnetRef, magnetX, magnetY, magnetMove, magnetLeave] = useMagnetic(0.35);

  useEffect(() => {
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      gsap.set('[data-closing-word]', { yPercent: 120 });
      gsap.set('[data-closing-copy]', { y: 32, autoAlpha: 0 });
      gsap.set('[data-closing-cta]', { y: 24, autoAlpha: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top 75%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .to('[data-closing-word]', {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: 'power4.out',
        })
        .to('[data-closing-copy]', { y: 0, autoAlpha: 1, duration: 0.8 }, '-=0.5')
        .to('[data-closing-cta]', { y: 0, autoAlpha: 1, duration: 0.7 }, '-=0.45');

      gsap.to('[data-closing-glow]', {
        scale: 1.1,
        opacity: 0.8,
        duration: 5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
        .fromTo('[data-closing-glow]', { y: 60 }, { y: -60, ease: 'none' });
    }, scope);

    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="start"
      ref={scopeRef}
      className="relative overflow-hidden bg-black py-32 md:py-44"
    >
      <div
        aria-hidden="true"
        data-closing-glow
        className="layer-bg inset-0 will-change-transform"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 40%, oklch(0.78 0.17 55 / 0.26), transparent 60%)',
        }}
      />

      <Container className="relative">
        <h2 className="max-w-5xl font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          {LEAD_WORDS.map((word) => (
            <span
              key={word}
              className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top"
            >
              <span data-closing-word className="inline-block will-change-transform">
                {word}
                {'\u00A0'}
              </span>
            </span>
          ))}
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
            <span data-closing-word className="inline-block will-change-transform">
              <span className="text-brand">solution</span>?
            </span>
          </span>
        </h2>

        <p data-closing-copy className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65">
          Stop settling for single-product configurations. Partner with a multi-sector engineering
          team that understands the scale of your ambitions.
        </p>

        <div data-closing-cta className="mt-12">
          <motion.div
            ref={magnetRef}
            onMouseMove={magnetMove}
            onMouseLeave={magnetLeave}
            style={{ x: magnetX, y: magnetY }}
            whileTap={{ scale: 0.96 }}
            className="inline-block"
          >
            <Button href="/contact" size="lg">
              Get Started
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}