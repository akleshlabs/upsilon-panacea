import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/Container/Container';
import { SectionLabel } from '@/components/Section/Section';
import { GetStartedForm } from '@/features/contact/components/GetStartedForm';

export const metadata: Metadata = {
  title: 'Get Started',
  description:
    'Project intake for Upsilon Panacea. Scope your ecosystem integration with a multi-sector engineering team.',
};

const ENTERPRISE_VALUES = [
  'MULTI-SECTOR ENGINEERING DEPTH',
  'ENTERPRISE DOCUMENTATION STANDARDS',
  'QA-HARDENED DELIVERY PIPELINES',
  'NEPAL-FIRST INFRASTRUCTURE DESIGN',
] as const;

export default function ContactPage() {
  return (
    <div className="bg-black text-white">
      <Container className="flex items-center justify-between py-5">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-3 font-display text-lg font-bold tracking-tight"
        >
          <span aria-hidden="true" className="inline-block size-2.5 bg-brand" />
          Upsilon Panacea
        </Link>
        <Link
          href="/"
          className="label-micro flex min-h-11 items-center gap-2 text-white/60 transition-colors hover:text-brand-bright"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Return
        </Link>
      </Container>

      <div className="grid lg:grid-cols-2">
        {/* Left column: crisp enterprise values (DESIGN.md 3.5 split layout) */}
        <div className="relative overflow-hidden bg-black">
          <div
            aria-hidden="true"
            className="layer-bg inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 80%, oklch(0.78 0.17 55 / 0.16), transparent 60%)',
            }}
          />
          <Container className="relative py-16 md:py-24">
            <SectionLabel>The Get Started Matrix</SectionLabel>
            <h1 className="mt-8 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
              Let’s engineer your remedy.
            </h1>
            <p className="mt-8 max-w-md font-display text-xl text-brand-bright">
              “The easiest way for Nepali businesses to access digital infrastructure.”
            </p>
            <ul className="mt-14 grid gap-2">
              {ENTERPRISE_VALUES.map((value) => (
                <li key={value} className="flex min-h-11 items-center gap-4">
                  <span aria-hidden="true" className="size-2 shrink-0 bg-brand" />
                  <span className="label-micro text-white/80">{value}</span>
                </li>
              ))}
            </ul>
          </Container>
        </div>

        {/* Right column: the intake form (DESIGN.md 3.5). Minimum 44px input surfaces. */}
        <div className="bg-white text-black">
          <Container className="py-16 md:py-24">
            <p className="label-micro text-black/60">Project Intake / 2026</p>
            <GetStartedForm />
          </Container>
        </div>
      </div>
    </div>
  );
}