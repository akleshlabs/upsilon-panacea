'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LINKS = [
  { label: 'Ecosystems', href: '/#ecosystems' },
  { label: 'Solution Atlas', href: '/#atlas' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Field Evidence', href: '/#stories' },
  { label: 'Get Started', href: '/contact' },
] as const;

/* CONTENT.md 2.10 global footer. White editorial bookend with a
   three-block staggered reveal. Link hovers use tracking expansion
   per the DESIGN.md 3.1 interaction language. */
export function Footer() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      gsap.set('[data-footer-reveal]', { y: 32, autoAlpha: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top 88%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .to('[data-footer-reveal]', {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.12,
          clearProps: 'transform',
        });
    }, scope);

    if (document.readyState === 'complete') {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <footer className="bg-white text-black">
      <div ref={scopeRef} className="mx-auto w-full max-w-[1320px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div data-footer-reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 font-display text-lg font-bold tracking-tight">
              <span aria-hidden="true" className="inline-block size-2.5 bg-brand" />
              Upsilon Panacea
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-black/65">
              Upsilon Panacea stands at the intersection of complex architectural challenge and
              universal digital remedy, engineering high-taste infrastructure for Nepal’s digital
              evolution.
            </p>
          </div>

          <nav data-footer-reveal aria-label="Footer" className="lg:col-span-5">
            {/* <p className="label-micro text-black/50">Index</p> */}
            <ul className="mt-4">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="flex min-h-11 items-center gap-3 text-black/80 transition-[color,letter-spacing] duration-300 hover:tracking-[0.06em] hover:text-brand-deep"
                  >
                    <span aria-hidden="true" className="size-1.5 bg-brand" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div data-footer-reveal className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-black/60">© 2026 Upsilon Panacea. All Rights Reserved.</p>
          <p className="label-micro text-black/40">Organic Digitalism · Nepal</p>
        </div>
      </div>
    </footer>
  );
}