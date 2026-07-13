"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

/**
 * Accessible, custom-styled checkbox.
 * 
 * ✅ FIX: The entire component is now wrapped in a <label>.
 * This ensures that clicking the visual box OR the text triggers the native input.
 */
const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, checked = false, onCheckedChange, id, ...props }, ref) => {
    const inputId = id || `checkbox-${label.replace(/\s+/g, '-').toLowerCase()}`;

    return (
      // ✅ Wrap everything in a label so clicking anywhere toggles the input
      <label 
        htmlFor={inputId} 
        className={cn("flex items-center gap-2 cursor-pointer group", className)}
      >
        {/* Native input: visually hidden but accessible */}
        <input
          type="checkbox"
          id={inputId}
          ref={ref}
          checked={checked}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          className="sr-only peer"
          {...props}
        />
        
        {/* Visual Box */}
        <span
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded border bg-background/50",
            "transition-all duration-200",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50",
            "group-hover:border-primary/50",
            // Dynamic styling based on React state
            checked ? "border-primary bg-primary" : "border-border"
          )}
        >
          <Check 
            className={cn(
              "h-3.5 w-3.5 text-primary-foreground transition-opacity duration-200",
              checked ? "opacity-100" : "opacity-0"
            )} 
          />
        </span>
        
        {/* Text Label (Now just a span since the parent is the label) */}
        <span className="text-sm font-medium leading-none text-foreground/80 peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
          {label}
        </span>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };