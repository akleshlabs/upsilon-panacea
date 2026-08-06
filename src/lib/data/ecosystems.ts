import type { Ecosystem } from '@/types/service.types';

/*
  Dataset from CONTENT.md 2.5.
  One approved amendment: SIMplify icon value changed from "Sim" to "SimGlyph"
  because the installed lucide-react build exports no Sim member.
  All other strings and keys remain immutable.
*/
export const ECOSYSTEMS: Ecosystem[] = [
  {
    id: 'financial',
    title: 'Financial Solutions',
    tagline:
      'Money, managed your way. Take control of your finances with tools that simplify payments, banking, and rewards.',
    products: [
      {
        id: 'fineasy',
        name: 'FinEasy',
        description: 'Connects bank accounts, tracks spending, pays bills, and earns rewards.',
        slogan: 'सहज र सफल आर्थिक व्यवस्थापन।',
        icon: 'Wallet',
      },
      {
        id: 'cica',
        name: 'CICA',
        description:
          'Instantly issues cards under multiple schemes via CardFlow, acquires merchants, and tracks transactions.',
        icon: 'CreditCard',
      },
      {
        id: 'remithub',
        name: 'RemitHub',
        description: 'A unified global remittance platform for fast, cross-border payments.',
        icon: 'Send',
      },
      {
        id: 'walletx',
        name: 'WalletX',
        description: 'A digital wallet providing payments, transfers, and financial tracking features.',
        icon: 'Smartphone',
      },
      {
        id: 'egcards',
        name: 'EGCards',
        description: 'Cashless top-ups and payments at vehicle terminals for commuters.',
        slogan: 'नगदको झन्झट छोडौं, इजीकार्ड्स रोजौं।',
        icon: 'Bus',
      },
    ],
  },
  {
    id: 'agriculture',
    title: 'Agriculture & Lifestyle Solutions',
    tagline: 'Grow, live, thrive. Empower your farming and health with platforms that connect and support.',
    products: [
      {
        id: 'kisansewa',
        name: 'KisanSewa',
        description:
          'Crop trading marketplace, instant loans/BNPL, bill payments with Kisan Card, and expert consultation.',
        slogan: 'स्वदेशी खेती, स्वदेशी बजार।',
        icon: 'Sprout',
      },
      {
        id: 'medisync',
        name: 'MediSync',
        description:
          'Health companion app to track medical records and locate nearby hospitals, doctors, and medicines.',
        icon: 'HeartPulse',
      },
    ],
  },
  {
    id: 'telecom',
    title: 'Telecom & Mobility Solutions',
    tagline:
      'Connect smarter, move faster. Streamline connectivity and vehicle-related operations with cutting-edge tools.',
    products: [
      {
        id: 'simplify',
        name: 'SIMplify',
        description: 'Tailored for telcos to manage the entire SIM lifecycle from activation to deactivation.',
        icon: 'SimGlyph',
      },
      {
        id: 'telematicpro',
        name: 'TelematicPro',
        description:
          'Streamlines vehicle telematics, card management, transaction tracking, and secure payments.',
        icon: 'Car',
      },
    ],
  },
  {
    id: 'api-dev',
    title: 'API & Developer Solutions',
    tagline: 'Build fast, scale big. Create and manage APIs with tools designed for speed and scalability.',
    products: [
      {
        id: 'rapidapi',
        name: 'RapidAPI',
        description: 'Allows developers to build and launch custom, scalable APIs in minutes.',
        icon: 'Zap',
      },
      {
        id: 'apinexus',
        name: 'APINexus',
        description: 'An API gateway built to create, manage, govern, and monetize corporate APIs.',
        icon: 'Network',
      },
    ],
  },
];