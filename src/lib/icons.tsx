import { 
  Wallet, CreditCard, Send, Smartphone, Bus, 
  Sprout, HeartPulse, CardSim , Car, Zap, Network, 
  Code2, Palette, FileText, ShieldCheck, 
  type LucideProps 
} from "lucide-react";
import { type ComponentType, type ReactNode } from "react";

/**
 * Maps string identifiers from our data layer to actual Lucide React components.
 * This allows us to store icon names as strings in our CMS/Data file while
 * maintaining strict type safety in the UI.
 */
export function getIcon(name: string, props: LucideProps = {}): ReactNode {
  const iconMap: Record<string, ComponentType<LucideProps>> = {
    // Financial
    Wallet,
    CreditCard,
    Send,
    Smartphone,
    Bus,
    // Agriculture
    Sprout,
    HeartPulse,
    // Telecom
    CardSim,
    Car,
    // API
    Zap,
    Network,
    // Services
    Code2,
    Palette,
    FileText,
    ShieldCheck,
  };

  // Fallback to Zap if the icon name isn't found
  const IconComponent = iconMap[name] || Zap;
  
  // Return the rendered element, not the component type
  return <IconComponent {...props} />;
}