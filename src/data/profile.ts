import type { CvDocument, ExperienceItem, ReferenceContact } from '../types/portfolio';

export const PROFILE = {
  fullName: 'Brayan Stid Cortés Lombana',
  alias: 'bscl',
  role: 'Full-Stack Architect · Dynamics 365 F&O · AI Engineering',
  location: 'Neiva, Huila, Colombia',
  email: 'brayanstidcorteslombana@gmail.com',
  phone: '+57 310 2944 906',
  githubUrl: 'https://github.com/brayancortes22',
  linkedinUrl: 'https://www.linkedin.com/in/brayan-stid-cortes-lombana',
  portfolioUrl: 'https://brayancortes22.github.io/',
  bio: 'Tecnólogo en Análisis y Desarrollo de Software y Técnico en Programación de Software (SENA) con 1 año de experiencia práctica en desarrollo ERP Dynamics 365 F&O (X++), arquitecturas .NET 10 / Java 21, gráficos WebGL a 60 FPS e Ingeniería Asistida por IA.',
  certifications: [
    'Galactic Problem Solver — NASA Space Apps Challenge (Nov 2026)',
    'Tecnólogo en Análisis y Desarrollo de Software — SENA (Oct 2026)',
    'Técnico en Programación de Software — SENA (Nov 2023)',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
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
      'Diseño y desarrollo en PHP 8 y MySQL (PDO) de plataforma E-Commerce con catálogo dinámico filtrable, carrito en sesión con cierre por WhatsApp, roles Admin/Cliente, carga validada de productos y reporte de ventas.',
  },
];

export const CV_DOCUMENTS: CvDocument[] = [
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
