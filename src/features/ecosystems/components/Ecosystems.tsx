'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ECOSYSTEMS } from '@/lib/data/ecosystems';
import { DataIcon } from '@/lib/utils/icons';
import { Container } from '@/components/Container/Container';
import { SectionLabel } from '@/components/Section/Section';
import { cn } from '@/lib/utils/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Ecosystem, Product } from '@/types/service.types';

gsap.registerPlugin(ScrollTrigger);

/*
  DESIGN.md 3.3 bento mandate: varied spans, no symmetrical repeating cards.
  SKILL.md 2: header boldly overlaps the visual container below it.
  Phase B.4: one-shot per-block reveals. No scrub loops in this section.
*/

const FIVE_SPANS = ['md:col-span-3', 'md:col-span-3', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2'];

function productSpan(ecosystemIndex: number, productIndex: number, count: number): string {
  if (count === 5) return FIVE_SPANS[productIndex] ?? 'md:col-span-2';
  if (count === 2) {
    const wide = ecosystemIndex % 2 === 0 ? 'md:col-span-4' : 'md:col-span-2';
    const narrow = ecosystemIndex % 2 === 0 ? 'md:col-span-2' : 'md:col-span-4';
    return productIndex === 0 ? wide : narrow;
  }
  return 'md:col-span-3';
}

function ProductCard({
  product,
  featured,
  spanClass,
}: {
  product: Product;
  featured: boolean;
  spanClass: string;
}) {
  return (
    <article
      data-eco-card
      className={cn(
        'group flex flex-col gap-4 p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8',
        spanClass,
        featured ? 'bg-brand text-black' : 'bg-black text-white',
      )}
      {...(featured ? { 'data-cursor-theme': 'invert' } : {})}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            'grid size-12 place-items-center',
            featured ? 'bg-black text-brand-bright' : 'bg-white/10 text-brand-bright',
          )}
        >
          <DataIcon name={product.icon} className="size-6" aria-hidden="true" />
        </span>
        <span className={cn('label-micro', featured ? 'text-black/60' : 'text-white/40')}>
          {product.id}
        </span>
      </div>

      <h4 className="font-display text-2xl font-bold tracking-tight">{product.name}</h4>
      <p className={cn('text-sm leading-relaxed', featured ? 'text-black/75' : 'text-white/65')}>
        {product.description}
      </p>

      {product.slogan ? (
        <p
          className={cn(
            'label-micro mt-auto pt-2',
            featured ? 'text-black/80' : 'text-brand-bright',
          )}
        >
          {product.slogan}
        </p>
      ) : null}
    </article>
  );
}

function EcosystemBlock({ ecosystem, index }: { ecosystem: Ecosystem; index: number }) {
  const inverted = index % 2 === 1;
  const count = ecosystem.products.length;

  return (
    <div data-eco-block className="grid items-start gap-10 pt-16 md:pt-24 lg:grid-cols-12">
      <div data-eco-meta className={cn('lg:col-span-4', inverted && 'lg:order-2')}>
        <span aria-hidden="true" className="block font-display text-[5rem] leading-none font-bold text-black/10">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">{ecosystem.title}</h3>
        <p className="mt-5 max-w-sm leading-relaxed text-black/60">{ecosystem.tagline}</p>
        <p className="label-micro mt-6 text-black/50">
          {String(count).padStart(2, '0')} Modules · {ecosystem.id} Stack
        </p>
      </div>

      <div className={cn('lg:col-span-8', inverted && 'lg:order-1')}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {ecosystem.products.map((product, productIndex) => (
            <ProductCard
              key={product.id}
              product={product}
              featured={productIndex === 0}
              spanClass={productSpan(index, productIndex, count)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Ecosystems() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const scope = scopeRef.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      gsap.set('[data-eco-label]', { x: -24, autoAlpha: 0 });
      gsap.set('[data-eco-heading]', { y: 60, autoAlpha: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope,
            start: 'top 80%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .to('[data-eco-label]', { x: 0, autoAlpha: 1, duration: 0.6 })
        .to('[data-eco-heading]', { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power4.out' }, '-=0.3');

      const blocks = gsap.utils.toArray<HTMLElement>('[data-eco-block]');

      blocks.forEach((block, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        const meta = block.querySelector<HTMLElement>('[data-eco-meta]');
        const cards = block.querySelectorAll<HTMLElement>('[data-eco-card]');

        if (meta) gsap.set(meta, { x: 48 * direction, autoAlpha: 0 });
        gsap.set(cards, { y: 48, autoAlpha: 0 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: block,
              start: 'top 78%',
              once: true,
            },
            defaults: { ease: 'power3.out' },
          })
          .to(meta, { x: 0, autoAlpha: 1, duration: 0.8 })
          .to(
            cards,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.08,
              /* Clear GSAP's inline transform once each card's rise-in
                 completes. This returns the card to pure CSS control so the
                 Tailwind hover lift (-translate-y-1) is no longer overridden
                 by a leftover inline transform. The end position already
                 matches the natural position, so clearing causes no jump. */
              clearProps: 'transform',
            },
            '-=0.45',
          );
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
    <section id="ecosystems" className="relative overflow-hidden bg-white py-28 text-black md:py-36">
      <Container>
        <div ref={scopeRef}>
          <div data-eco-label>
            <SectionLabel className="text-black/60">The Product Constellation</SectionLabel>
          </div>

          <h2
            data-eco-heading
            className="relative z-10 mt-8 -mb-4 font-display text-[clamp(2.5rem,7vw,6rem)] font-bold tracking-[-0.04em] md:-mb-8"
          >
            Four Ecosystems.
          </h2>

          {ECOSYSTEMS.map((ecosystem, index) => (
            <EcosystemBlock key={ecosystem.id} ecosystem={ecosystem} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}