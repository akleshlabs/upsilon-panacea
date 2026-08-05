import {
  Wallet, CreditCard, Send, Smartphone, Bus,
  Sprout, HeartPulse, Car,
  Zap, Network,
  Code2, Palette, FileText, ShieldCheck,
  HelpCircle, 
  type LucideProps
} from "lucide-react";
import { type ComponentType } from "react";

/**
 * Explicit mapping of string identifiers from content.ts to Lucide components.
 * This guarantees tree-shaking (only imported icons are bundled) and prevents 
 * runtime errors from invalid string names without using 'any'.
 */
const iconMap: Record<string, ComponentType<LucideProps>> = {
  Wallet, CreditCard, Send, Smartphone, Bus,
  Sprout, HeartPulse, 
  Sim: Smartphone, // Fallback for 'Sim' as Lucide lacks a specific 'Sim' icon
  Car, Zap, Network,
  Code2, Palette, FileText, ShieldCheck,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

/**
 * Server Component that resolves a string name to a Lucide icon.
 * Kept as a Server Component to avoid adding to the client JS bundle.
 */
export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  // Trim whitespace from content.ts strings (e.g., "Wallet ")
  const cleanName = name.trim();
  const IconComponent = iconMap[cleanName] || HelpCircle;
  
  return <IconComponent {...props} />;
}