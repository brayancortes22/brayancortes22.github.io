import type { CvDocument, ExperienceItem, Locale, ReferenceContact } from '../types/portfolio';

export const PROFILE_BASE = {
  fullName: 'Brayan Stid Cortés Lombana',
  alias: 'bscl',
  location: 'Neiva, Huila, Colombia',
  email: 'brayanstidcorteslombana@gmail.com',
  phone: '+57 310 2944 906',
  githubUrl: 'https://github.com/brayancortes22',
  linkedinUrl: 'https://www.linkedin.com/in/brayan-stid-cortes-lombana',
  portfolioUrl: 'https://brayancortes22.github.io/',
};

export function getProfile(locale: Locale) {
  if (locale === 'en') {
    return {
      ...PROFILE_BASE,
      role: 'Full-Stack Architect · Dynamics 365 F&O · Co-Founder @ GLAC Tinto Games',
      bio: 'SENA Software Analysis & Development Technologist & Software Programming Technician with 1 year of practical experience in Microsoft Dynamics 365 F&O (X++), .NET 10 / Java 21 / Rust architectures, 60 FPS WebGL graphics, and AI-assisted engineering.',
      certifications: [
        'Galactic Problem Solver — NASA Space Apps Challenge (Nov 2026)',
        'Technologist in Software Analysis & Development — SENA (Oct 2026)',
        'Software Programming Technician — SENA (Nov 2023)',
      ],
    };
  }

  return {
    ...PROFILE_BASE,
    role: 'Full-Stack Architect · Dynamics 365 F&O · Co-Founder @ GLAC Tinto Games',
    bio: 'Tecnólogo en Análisis y Desarrollo de Software y Técnico en Programación de Software (SENA) con 1 año de experiencia práctica en desarrollo ERP Dynamics 365 F&O (X++), arquitecturas .NET 10 / Java 21 / Rust, gráficos WebGL a 60 FPS e Ingeniería Asistida por IA.',
    certifications: [
      'Galactic Problem Solver — NASA Space Apps Challenge (Nov 2026)',
      'Tecnólogo en Análisis y Desarrollo de Software — SENA (Oct 2026)',
      'Técnico en Programación de Software — SENA (Nov 2023)',
    ],
  };
}

export function getExperiences(locale: Locale): ExperienceItem[] {
  if (locale === 'en') {
    return [
      {
        role: 'Microsoft Dynamics 365 F&O Developer',
        company: 'Software Resources Factory S.A.S',
        period: 'Dec 2025 – Jun 2026 (6 mos)',
        summary:
          'Modular X++ extensions via Chain of Command (CoC), DMF/OData data entities (WHS), SSRS reporting, and SQL Server inventory traceability.',
      },
      {
        role: 'E-Commerce Web Developer (SENA Productive Project)',
        company: 'Algeri Coffee (via I.E. Juan XXIII)',
        period: '2023 (6 mos)',
        summary:
          'Designed and built a PHP + MySQL product catalog & order management E-Commerce storefront with full source code handoff.',
      },
    ];
  }

  return [
    {
      role: 'Desarrollador Microsoft Dynamics 365 F&O',
      company: 'Software Resources Factory S.A.S',
      period: 'Dic 2025 – Jun 2026 (6 meses)',
      summary:
        'Extensiones en X++ (Chain of Command), entidades de datos DMF/OData (WHS), reportes SSRS y trazabilidad de inventario en SQL Server.',
    },
    {
      role: 'Desarrollador Web E-Commerce (Proyecto Productivo SENA)',
      company: 'Algeri Coffee (vía I.E. Juan XXIII)',
      period: '2023 (6 meses)',
      summary:
        'Desarrollo en PHP de plataforma E-Commerce de catálogo comercial y pedidos con entrega completa de código fuente al cliente.',
    },
  ];
}

export function getCvDocuments(locale: Locale): CvDocument[] {
  if (locale === 'en') {
    return [
      {
        id: 'visual',
        title: 'Visual Resume (2026)',
        subtitle: '2-column executive layout with headshot & full profile',
        fileUrl: '/cv/CV-Brayan-Cortes-Visual.pdf',
        fileName: 'CV-Brayan-Cortes-Visual.pdf',
      },
      {
        id: 'ats-general',
        title: 'ATS Resume — Full-Stack & AI Architecture',
        subtitle: 'Strict 1-page format optimized for automated ATS',
        fileUrl: '/cv/CV-Brayan-Cortes-ATS-General.pdf',
        fileName: 'CV-Brayan-Cortes-ATS-General.pdf',
      },
      {
        id: 'ats-d365',
        title: 'ATS Resume — Microsoft Dynamics 365 F&O',
        subtitle: 'Focused on X++, CoC, DMF, SSRS & .NET integrations',
        fileUrl: '/cv/CV-Brayan-Cortes-Dynamics365-ATS.pdf',
        fileName: 'CV-Brayan-Cortes-Dynamics365-ATS.pdf',
      },
    ];
  }

  return [
    {
      id: 'visual',
      title: 'Hoja de Vida Visual (2026)',
      subtitle: 'Diseño 2 columnas con fotografía y perfil completo',
      fileUrl: '/cv/CV-Brayan-Cortes-Visual.pdf',
      fileName: 'CV-Brayan-Cortes-Visual.pdf',
    },
    {
      id: 'ats-general',
      title: 'CV ATS — Full-Stack & Arquitectura IA',
      subtitle: '1 página optimizada para filtros automatizados',
      fileUrl: '/cv/CV-Brayan-Cortes-ATS-General.pdf',
      fileName: 'CV-Brayan-Cortes-ATS-General.pdf',
    },
    {
      id: 'ats-d365',
      title: 'CV ATS — Microsoft Dynamics 365 F&O',
      subtitle: 'Especializado en X++, CoC, DMF, SSRS y .NET',
      fileUrl: '/cv/CV-Brayan-Cortes-Dynamics365-ATS.pdf',
      fileName: 'CV-Brayan-Cortes-Dynamics365-ATS.pdf',
    },
  ];
}

export const REFERENCES: ReferenceContact[] = [
  {
    name: 'Nicolás Mosquera',
    company: 'Software Resources Factory S.A.S',
    phone: '+57 314 401 4657',
  },
  {
    name: 'Liliana Lombana',
    company: 'Proyecto Accesorios Lilís',
    phone: '+57 317 481 1570',
  },
];
