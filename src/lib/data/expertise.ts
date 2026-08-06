import type { ExpertiseService } from '@/types/service.types';

export const EXPERTISE: ExpertiseService[] = [
  {
    id: 'web-app',
    title: 'Web & App Development',
    description: 'Building modern, responsive platforms.',
    icon: 'Code2',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Creating intuitive, user-friendly interfaces.',
    icon: 'Palette',
  },
  {
    id: 'business',
    title: 'Business Solutions & Documentation',
    description: 'Custom tools and clear operational documentation.',
    icon: 'FileText',
  },
  {
    id: 'qa',
    title: 'QA & Testing',
    description: 'Rigorous testing and quality assurance.',
    icon: 'ShieldCheck',
  },
];