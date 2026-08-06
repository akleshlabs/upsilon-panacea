import type { MapEdge, MapNode } from '../types/connected-nepal.types';

/*
  Confirmed anchor parameter 4: topology derived from CONTENT.md.
  APINexus sits as the central gateway backbone. Every ecosystem hub
  routes through it, and cross-links demonstrate system dependencies
  (e.g. FinEasy -> APINexus, EGCards -> TelematicPro).
*/
export const MAP_NODES: MapNode[] = [
  { id: 'apinexus', label: 'APINexus', kind: 'core', x: 600, y: 380, labelDy: 62, anchor: 'middle' },

  { id: 'hub-financial', label: 'Financial', kind: 'hub', ecosystem: 'financial', x: 250, y: 220, labelDy: -36, anchor: 'middle' },
  { id: 'hub-agriculture', label: 'Agriculture & Lifestyle', kind: 'hub', ecosystem: 'agriculture', x: 950, y: 220, labelDy: -36, anchor: 'middle' },
  { id: 'hub-telecom', label: 'Telecom & Mobility', kind: 'hub', ecosystem: 'telecom', x: 250, y: 540, labelDy: 48, anchor: 'middle' },
  { id: 'hub-api', label: 'API & Developer', kind: 'hub', ecosystem: 'api-dev', x: 950, y: 540, labelDy: 48, anchor: 'middle' },

  { id: 'fineasy', label: 'FinEasy', kind: 'product', ecosystem: 'financial', x: 120, y: 120, labelDx: 0, labelDy: -24, anchor: 'middle' },
  { id: 'cica', label: 'CICA', kind: 'product', ecosystem: 'financial', x: 390, y: 110, labelDx: 0, labelDy: -24, anchor: 'middle' },
  { id: 'remithub', label: 'RemitHub', kind: 'product', ecosystem: 'financial', x: 110, y: 320, labelDx: -24, labelDy: 4, anchor: 'end' },
  { id: 'walletx', label: 'WalletX', kind: 'product', ecosystem: 'financial', x: 380, y: 300, labelDx: 24, labelDy: 4, anchor: 'start' },
  { id: 'egcards', label: 'EGCards', kind: 'product', ecosystem: 'financial', x: 150, y: 430, labelDx: -24, labelDy: 4, anchor: 'end' },

  { id: 'kisansewa', label: 'KisanSewa', kind: 'product', ecosystem: 'agriculture', x: 830, y: 120, labelDx: 0, labelDy: -24, anchor: 'middle' },
  { id: 'medisync', label: 'MediSync', kind: 'product', ecosystem: 'agriculture', x: 1080, y: 130, labelDx: 0, labelDy: -24, anchor: 'middle' },

  { id: 'simplify', label: 'SIMplify', kind: 'product', ecosystem: 'telecom', x: 130, y: 630, labelDx: 0, labelDy: 32, anchor: 'middle' },
  { id: 'telematicpro', label: 'TelematicPro', kind: 'product', ecosystem: 'telecom', x: 390, y: 650, labelDx: 0, labelDy: 32, anchor: 'middle' },

  { id: 'rapidapi', label: 'RapidAPI', kind: 'product', ecosystem: 'api-dev', x: 1080, y: 640, labelDx: 0, labelDy: 32, anchor: 'middle' },
];

export const MAP_EDGES: MapEdge[] = [
  { id: 'edge-fin-core', from: 'hub-financial', to: 'apinexus', kind: 'backbone' },
  { id: 'edge-agr-core', from: 'hub-agriculture', to: 'apinexus', kind: 'backbone' },
  { id: 'edge-tel-core', from: 'hub-telecom', to: 'apinexus', kind: 'backbone' },
  { id: 'edge-api-core', from: 'hub-api', to: 'apinexus', kind: 'backbone' },

  { id: 'edge-fin-fineasy', from: 'hub-financial', to: 'fineasy', kind: 'branch' },
  { id: 'edge-fin-cica', from: 'hub-financial', to: 'cica', kind: 'branch' },
  { id: 'edge-fin-remithub', from: 'hub-financial', to: 'remithub', kind: 'branch' },
  { id: 'edge-fin-walletx', from: 'hub-financial', to: 'walletx', kind: 'branch' },
  { id: 'edge-fin-egcards', from: 'hub-financial', to: 'egcards', kind: 'branch' },

  { id: 'edge-agr-kisansewa', from: 'hub-agriculture', to: 'kisansewa', kind: 'branch' },
  { id: 'edge-agr-medisync', from: 'hub-agriculture', to: 'medisync', kind: 'branch' },

  { id: 'edge-tel-simplify', from: 'hub-telecom', to: 'simplify', kind: 'branch' },
  { id: 'edge-tel-telematicpro', from: 'hub-telecom', to: 'telematicpro', kind: 'branch' },

  { id: 'edge-api-rapidapi', from: 'hub-api', to: 'rapidapi', kind: 'branch' },

  { id: 'edge-cross-fineasy-core', from: 'fineasy', to: 'apinexus', kind: 'cross' },
  { id: 'edge-cross-egcards-telematicpro', from: 'egcards', to: 'telematicpro', kind: 'cross' },
  { id: 'edge-cross-kisansewa-fineasy', from: 'kisansewa', to: 'fineasy', kind: 'cross' },
  { id: 'edge-cross-remithub-walletx', from: 'remithub', to: 'walletx', kind: 'cross' },
  { id: 'edge-cross-cica-walletx', from: 'cica', to: 'walletx', kind: 'cross' },
];