"use client";

import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "motion/react";

// Define strict variants for our button styles
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Primary: Solid gradient with subtle glow
        default: "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:brightness-110",
        // Secondary: Glassmorphism effect
        glass: "glass text-foreground hover:bg-white/10",
        // Outline: Subtle border, transparent bg
        outline: "border border-border bg-transparent text-foreground hover:bg-foreground/5",
        // Ghost: No background, subtle hover
        ghost: "text-foreground hover:bg-foreground/5",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-8 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children">,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

/**
 * Custom Button component using motion for subtle hover/tap feedback.
 * Uses forwardRef to allow parent components to attach refs (e.g., for forms).
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <motion.button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        // Subtle scale down on tap/click for tactile feedback
        whileTap={{ scale: 0.97 }} 
        // Subtle scale up on hover for premium feel
        whileHover={{ scale: 1.02 }} 
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };