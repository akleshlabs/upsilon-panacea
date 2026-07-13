import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Standardized wrapper for all major page sections.
 * Ensures consistent vertical padding, max-width, and horizontal centering.
 */
export function SectionWrapper({ children, className, id }: SectionWrapperProps) {
  return (
    <section 
      id={id}
      className={cn(
        "relative w-full py-24 md:py-32 px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {/* Inner container to constrain max width */}
      <div className="mx-auto w-full max-w-7xl">
        {children}
      </div>
    </section>
  );
}