export type ServiceCategory = 'audiovisual' | 'branding' | 'web' | 'social';

export interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  features: string[];
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  client: string;
  category: string;
  title: string;
  description: string;
  metrics: {
    label: string;
    value: string;
  }[];
  image?: string;
  mockupType: 'desktop' | 'mobile' | 'branding';
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: ServiceCategory;
  categoryLabel: string;
  image?: string;
  aspectRatio?: 'aspect-square' | 'aspect-4/3' | 'aspect-16/9' | 'aspect-3/4';
  description?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  subtitle?: string;
  logoUrl?: string;
  customSvg?: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  sublabel?: string;
}

export interface ImageStore {
  heroMainMockup?: string;
  heroSecondaryMockup?: string;
  heroMobileMockup?: string;
  heroCard1?: string;
  heroCard2?: string;
  founderPhoto?: string;
  clientLogos: Record<string, string>;
  portfolioImages: Record<string, string>;
  caseStudyImages: Record<string, string>;
}
