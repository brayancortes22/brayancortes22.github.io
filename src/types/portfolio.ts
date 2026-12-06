export type Locale = 'es' | 'en';

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: '3D & OLAP' | 'ERP & Enterprise' | 'Full-Stack' | 'AI & Architecture';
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
