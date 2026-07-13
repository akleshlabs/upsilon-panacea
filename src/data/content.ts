// ─── Strict Type Definitions ───

export interface Product {
  id: string;
  name: string;
  description: string;
  slogan?: string;
  /** Lucide icon name used to render the product icon */
  icon: string;
}

export interface Sector {
  id: string;
  title: string;
  tagline: string;
  products: Product[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

// ---- Slogan Content ----
export interface SloganContent {
  slogan: string[];
}

const sloganContent: SloganContent = {
  slogan: ["IGNITE", "INSPIRE", "INNOVATE"],
};

// ─── Site Content ───

export const siteConfig = {
  name: "Upsilon Panacea Pvt. Ltd.",
  shortName: "Upsilon Panacea",
  Slogan: sloganContent.slogan[0],
  heroHeading: "Our Solutions for a Smarter Future",
  heroDescription:
    "Transform your world with our innovative products and services, designed to empower farmers, businesses, and individuals across Nepal and beyond. Explore our solutions below.",
  mission:
    "Transform your world with our innovative products and services, designed to empower farmers, businesses, and individuals across Nepal and beyond.",
  copyright: `© ${new Date().getFullYear()} Upsilon Panacea Pvt. Ltd. All rights reserved.`,
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#financial" },
  { label: "Services", href: "#services" },
];

export const sectors: Sector[] = [
  {
    id: "financial",
    title: "Financial Solutions",
    tagline: "Money, managed your way. Take control of your finances with tools that simplify payments, banking, and rewards.",
    products: [
      {
        id: "fineasy",
        name: "FinEasy",
        description: "Connects bank accounts, tracks spending, pays bills, and earns rewards.",
        slogan: "सहज र सफल आर्थिक व्यवस्थापन।",
        icon: "Wallet",
      },
      {
        id: "cica",
        name: "CICA",
        description: "Instantly issues cards under multiple schemes via CardFlow, acquires merchants, and tracks transactions.",
        icon: "CreditCard",
      },
      {
        id: "remithub",
        name: "RemitHub",
        description: "A unified global remittance platform for fast, cross-border payments.",
        icon: "Send",
      },
      {
        id: "walletx",
        name: "WalletX",
        description: "A digital wallet providing payments, transfers, and financial tracking features.",
        icon: "Smartphone",
      },
      {
        id: "egcards",
        name: "EGCards",
        description: "Cashless top-ups and payments at vehicle terminals for commuters.",
        slogan: "नगदको झन्झट छोडौँ, इजीकार्ड्स रोजौँ।",
        icon: "Bus",
      },
    ],
  },
  {
    id: "agriculture",
    title: "Agriculture & Lifestyle Solutions",
    tagline: "Grow, live, thrive. Empower your farming and health with platforms that connect and support.",
    products: [
      {
        id: "kisansewa",
        name: "KisanSewa",
        description: "Crop trading marketplace, instant loans/BNPL, bill payments with Kisan Card, and expert consultation.",
        slogan: "स्वदेशी खेती, स्वदेशी बजार।",
        icon: "Sprout",
      },
      {
        id: "medisync",
        name: "MediSync",
        description: "Health companion app to track medical records and locate nearby hospitals, doctors, and medicines.",
        icon: "HeartPulse",
      },
    ],
  },
  {
    id: "telecom",
    title: "Telecom & Mobility Solutions",
    tagline: "Connect smarter, move faster. Streamline connectivity and vehicle-related operations with cutting-edge tools.",
    products: [
      {
        id: "simplify",
        name: "SIMplify",
        description: "Tailored for telcos to manage the entire SIM lifecycle from activation to deactivation.",
        icon: "Sim",
      },
      {
        id: "telematicpro",
        name: "TelematicPro",
        description: "Streamlines vehicle telematics, card management, transaction tracking, and secure payments.",
        icon: "Car",
      },
    ],
  },
  {
    id: "api-dev",
    title: "API & Developer Solutions",
    tagline: "Build fast, scale big. Create and manage APIs with tools designed for speed and scalability.",
    products: [
      {
        id: "rapidapi",
        name: "RapidAPI",
        description: "Allows developers to build and launch custom, scalable APIs in minutes.",
        icon: "Zap",
      },
      {
        id: "apinexus",
        name: "APINexus",
        description: "An API gateway built to create, manage, govern, and monetize corporate APIs.",
        icon: "Network",
      },
    ],
  },
];

export const services: ServiceItem[] = [
  {
    id: "web-app",
    title: "Web & App Development",
    description: "Building modern, responsive platforms.",
    icon: "Code2",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description: "Creating intuitive, user-friendly interfaces.",
    icon: "Palette",
  },
  {
    id: "business",
    title: "Business Solutions & Documentation",
    description: "Custom tools and clear operational documentation.",
    icon: "FileText",
  },
  {
    id: "qa",
    title: "QA & Testing",
    description: "Rigorous testing and quality assurance.",
    icon: "ShieldCheck",
  },
];

// ─── Footer Content ───

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const footerColumns: FooterColumn[] = [
  {
    title: "Solutions",
    links: [
      { label: "Financial Solutions", href: "#financial" },
      { label: "Agriculture & Lifestyle", href: "#agriculture" },
      { label: "Telecom & Mobility", href: "#telecom" },
      { label: "API & Developer Tools", href: "#api-dev" },
      { label: "Professional Services", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
];


// ─── Form Service Groups ───

export interface FormServiceOption {
  id: string;
  label: string;
}

export interface FormServiceGroup {
  category: string;
  options: FormServiceOption[];
}

export const formServiceGroups: FormServiceGroup[] = [
  {
    category: "Financial Management",
    options: [
      { id: "fineasy", label: "FinEasy" },
      { id: "cica", label: "CICA (Card Management)" },
      { id: "remithub", label: "RemitHub (Global Remittance)" },
      { id: "walletx", label: "WalletX (Digital Wallet)" },
      { id: "egcards", label: "EGCards (Vehicle Payments)" },
    ],
  },
  {
    category: "Agriculture & Healthcare",
    options: [
      { id: "kisansewa", label: "KisanSewa" },
      { id: "medisync", label: "MediSync" },
    ],
  },
  {
    category: "Telecom & Mobility",
    options: [
      { id: "simplify", label: "SIMplify" },
      { id: "telematicpro", label: "TelematicPro" },
    ],
  },
  {
    category: "API Solutions",
    options: [
      { id: "rapidapi", label: "RapidAPI" },
      { id: "apinexus", label: "APINexus" },
    ],
  },
  {
    category: "Professional Services",
    options: [
      { id: "web-dev", label: "Web & App Development" },
      { id: "ui-ux", label: "UI/UX Design" },
      { id: "business-sol", label: "Business Solutions" },
      { id: "qa-testing", label: "QA & Testing" },
    ],
  },
];