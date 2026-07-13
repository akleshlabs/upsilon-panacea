"use client";

import { Wallet, CreditCard, Send, Smartphone, Bus, type LucideIcon } from "lucide-react";
import type { Product } from "@/data/content";

const ICON_MAP: Record<string, LucideIcon> = {
  Wallet, CreditCard, Send, Smartphone, Bus,
};

interface GlassPanelProps {
  product: Product;
  index: number;
}

export function GlassPanel({ product, index }: GlassPanelProps) {
  const Icon = ICON_MAP[product.icon] || Wallet;

  return (
    // OUTER ANCHOR: Centers the origin and rotates the local 3D coordinate space
    <div
      className="absolute top-1/2 left-1/2 preserve-3d"
      style={{ transform: `rotateY(${index * 72}deg)` }}
    >
      {/* INNER CARD: Hardcoded w/h for perfect square, pushed forward on rotated Z axis */}
      <div
        className="w-[18vw] h-[18vw] -translate-x-1/2 -translate-y-1/2"
        style={{ transform: `translateZ(20vw)` }}
      >
        {/* The Glass Material */}
        <div className="relative w-full h-full rounded-[1.5rem] p-[1px] bg-[linear-gradient(135deg,hsl(var(--primary)/0.5),transparent_40%,hsl(var(--accent)/0.3))]">
          <div className="relative w-full h-full rounded-[calc(1.5rem-1px)] backdrop-blur-xl bg-[linear-gradient(135deg,hsl(222_47%_11%_/_0.8),hsl(222_47%_5%_/_0.4))] shadow-2xl overflow-hidden p-5 flex flex-col justify-between">
            
            {/* Giant Watermark Icon */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-10">
              <Icon className="w-[14vw] h-[14vw] text-primary" strokeWidth={0.5} />
            </div>

            {/* Top Content */}
            <div className="relative z-10">
              <div className="text-[10px] font-mono tracking-[0.2em] text-primary/80 uppercase mb-2">
                {String(index + 1).padStart(2, '0')} / 05
              </div>
              <div className="p-2 rounded-lg glass w-fit mb-3">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <h3 className="text-xl font-black tracking-tight text-foreground uppercase leading-none">
                {product.name}
              </h3>
              {product.slogan && (
                <p className="mt-1 text-[11px] font-light text-accent/90 italic">
                  {product.slogan}
                </p>
              )}
            </div>

            {/* Bottom Content */}
            <div className="relative z-10">
              <p className="text-[11px] text-foreground/70 leading-snug font-light">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}