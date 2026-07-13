import { type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase",
  {
    variants: {
      variant: {
        // Primary: Subtle glow with primary color
        default: "bg-primary/10 text-primary border border-primary/20",
        // Accent: Purple tint
        accent: "bg-accent/10 text-accent border border-accent/20",
        // Outline: Minimal, border-only
        outline: "bg-transparent text-foreground border border-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, variant, className }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)}>
      {children}
    </span>
  );
}