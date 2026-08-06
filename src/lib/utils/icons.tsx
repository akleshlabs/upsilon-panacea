import type { ComponentType, SVGProps } from 'react';
import {
  Bus,
  Car,
  Code2,
  CreditCard,
  FileText,
  HeartPulse,
  Network,
  Palette,
  Send,
  ShieldCheck,
  Smartphone,
  Sprout,
  Wallet,
  Zap,
} from 'lucide-react';

type GlyphComponent = ComponentType<SVGProps<SVGSVGElement>>;

/*
  Version-proof SIM glyph rendered in native lucide style
  (24px grid, currentColor, stroke width 2, round caps).
  CONTENT.md now references this glyph directly as "SimGlyph".
*/
function SimGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <rect x="8" y="12" width="8" height="6" rx="1" />
    </svg>
  );
}

/*
  Registry keyed by the icon strings declared in CONTENT.md.
  The registry is a module-level constant, so every lookup
  returns a referentially stable component.
*/
export const ICON_REGISTRY: Record<string, GlyphComponent> = {
  Wallet,
  CreditCard,
  Send,
  Smartphone,
  Bus,
  Sprout,
  HeartPulse,
  SimGlyph,
  Car,
  Zap,
  Network,
  Code2,
  Palette,
  FileText,
  ShieldCheck,
};

interface DataIconProps extends SVGProps<SVGSVGElement> {
  /** Exact icon key from CONTENT.md, e.g. "Wallet" or "SimGlyph" */
  name: string;
}

/*
  React Compiler-safe icon resolver.
  The lookup is a property access on a stable module constant,
  never a function call that fabricates a component during render.
*/
export function DataIcon({ name, ...props }: DataIconProps) {
  const Icon = ICON_REGISTRY[name] ?? Zap;
  return <Icon {...props} />;
}