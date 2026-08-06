/*
  Derived dataset. CONTENT.md section 2.6 defines the section label, heading,
  and subheadline but no explicit problem/response array. These pairs are
  grounded in the four ecosystems, their real products, and the challenge
  narrative. Swap in a canonical array here if one is provided; the component
  consumes this shape only.
*/
export interface AtlasPair {
  id: string;
  problemLabel: string;
  problem: string;
  solution: string;
  response: string;
  products: string[];
  ecosystem: string;
}

export const ATLAS_PAIRS: AtlasPair[] = [
  {
    id: 'atlas-financial',
    problemLabel: 'Financial',
    problem: 'Payments, banking, and rewards fragment across transit, trade, and transactions.',
    solution: 'Unified Financial Rail',
    response:
      'Connects bank accounts, issues cards, moves remittances, and digitizes wallets in one orchestrated layer.',
    products: ['FinEasy', 'CICA', 'RemitHub', 'WalletX', 'EGCards'],
    ecosystem: 'financial',
  },
  {
    id: 'atlas-agriculture',
    problemLabel: 'Agriculture',
    problem: 'Rural producers lack access to credit, markets, and health infrastructure.',
    solution: 'Connected Agrarian Layer',
    response: 'Crop marketplaces, instant loans, and health companions reach the last mile.',
    products: ['KisanSewa', 'MediSync'],
    ecosystem: 'agriculture',
  },
  {
    id: 'atlas-telecom',
    problemLabel: 'Telecom',
    problem: 'Telco and vehicle operations run on disconnected, manual systems.',
    solution: 'Mobility Control Plane',
    response: 'SIM lifecycle management and vehicle telematics unified with secure payments.',
    products: ['SIMplify', 'TelematicPro'],
    ecosystem: 'telecom',
  },
  {
    id: 'atlas-api',
    problemLabel: 'API',
    problem: 'Corporate APIs are ungoverned, unmonetized, and hard to scale.',
    solution: 'API Governance Gateway',
    response: 'Create, manage, govern, and monetize corporate APIs at scale.',
    products: ['RapidAPI', 'APINexus'],
    ecosystem: 'api-dev',
  },
];