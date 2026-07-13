"use client";

import { type ServiceItem } from "@/data/content";
import { getIcon } from "@/lib/icons";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
}

/**
 * A horizontal card layout for professional services.
 * Uses a subtle 3D tilt but focuses on clean, structured typography.
 */
export function ServiceCard({ service, className }: ServiceCardProps) {
  const iconElement = getIcon(service.icon, { 
    className: "h-8 w-8 text-accent" 
  });

  return (
    <TiltCard3D maxRotation={6} showGlare={false} className={cn("h-full", className)}>
      <div className="flex h-full items-center gap-6 p-6 glass rounded-2xl">
        {/* Icon Container */}
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
          {iconElement}
        </div>

        {/* Content */}
        <div>
          <h3 className="text-lg font-bold text-foreground mb-1">
            {service.title}
          </h3>
          <p className="text-sm text-foreground/60 leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>
    </TiltCard3D>
  );
}