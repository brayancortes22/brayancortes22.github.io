export type Locale = 'es' | 'en';

export type HeroFacetId = 'fullstack' | 'dynamics' | 'gamedev';

export type ProjectCategory = '3D & OLAP' | 'ERP & Enterprise' | 'Full-Stack' | 'AI & Architecture';

export type ProjectCategoryFilter = 'all' | ProjectCategory;

export interface HeroFacet {
  id: HeroFacetId;
  labelEs: string;
  labelEn: string;
  headlineTagEs: string;
  headlineTagEn: string;
  summaryEs: string;
  summaryEn: string;
  metricEs: string;
  metricEn: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface ArchitectureStage {
  layer: string;
  component: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accentColor: string;
  liveUrl?: string;
  repoUrl?: string;
  embeddable?: boolean;
  previewImage?: string;
  metrics: string;
  architectureFlow?: ArchitectureStage[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface CvDocument {
  id: string;
  title: string;
  subtitle: string;
  fileUrl: string;
  fileName: string;
}

export interface ReferenceContact {
  name: string;
  company: string;
  phone: string;
}
