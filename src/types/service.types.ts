export interface Product {
  id: string;
  name: string;
  description: string;
  slogan?: string;
  icon: string;
}

export interface Ecosystem {
  id: string;
  title: string;
  tagline: string;
  products: Product[];
}

export interface ExpertiseService {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CaseStudy {
  id: string;
  metric: string;
  title: string;
  summary: string;
}