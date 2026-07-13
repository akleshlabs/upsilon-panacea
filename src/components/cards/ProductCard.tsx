"use client";

import { type Product } from "@/data/content";
import { getIcon } from "@/lib/icons";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

/**
 * A premium product card that utilizes the TiltCard3D engine.
 * Features a glassmorphism background, dynamic icon glow, and hover effects.
 */
export function ProductCard({ product, className }: ProductCardProps) {
  const iconElement = getIcon(product.icon, { 
    className: "relative h-7 w-7 text-primary" 
  });

  return (
    <TiltCard3D className={cn("h-full", className)}>
      <div className="relative flex h-full flex-col items-start p-8 glass rounded-2xl">
        {/* Icon Container with Gradient Glow */}
        <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          {/* Glow effect behind icon */}
          <div className="absolute inset-0 rounded-xl bg-primary/20 blur-md opacity-50" />
          {iconElement}
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-foreground mb-2">
          {product.name}
        </h3>
        
        <p className="text-sm text-foreground/60 leading-relaxed mb-4 grow">
          {product.description}
        </p>

        {/* Slogan (if exists) */}
        {product.slogan && (
          <div className="mt-auto pt-4 border-t border-border w-full">
            <p className="text-xs italic text-primary/80 font-medium tracking-wide">
              &ldquo;{product.slogan}&ldquo;
            </p>
          </div>
        )}
      </div>
    </TiltCard3D>
  );
}