export interface ContactPayload {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  ecosystems: string[];
  details?: string;
}

export type ContactEcosystemOption =
  | 'Financial Solutions'
  | 'Agriculture & Lifestyle Solutions'
  | 'Telecom & Mobility Solutions'
  | 'API & Developer Solutions'
  | 'Professional Services Development';