import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';
import { Container } from '@/components/Container/Container';

export type SectionTone = 'dark' | 'light';

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  label?: string;
  className?: string;
  children: ReactNode;
}

const TONES: Record<SectionTone, string> = {
  dark: 'bg-black text-white',
  light: 'bg-white text-black',
};

/* Editorial micro-label marker used across every narrative module. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('label-micro flex items-center gap-3', className)}>
      <span aria-hidden="true" className="inline-block size-1.5 shrink-0 bg-brand" />
      {children}
    </p>
  );
}

export function Section({ id, tone = 'dark', label, className, children }: SectionProps) {
  return (
    <section id={id} className={cn('relative overflow-hidden py-24 md:py-32', TONES[tone], className)}>
      <Container>
        {label ? <SectionLabel>{label}</SectionLabel> : null}
        {children}
      </Container>
    </section>
  );
}