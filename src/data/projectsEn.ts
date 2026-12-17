import type { ProjectItem } from '../types/portfolio';
import { PROJECTS_ES } from './projectsEs';

export const PROJECTS_EN: ProjectItem[] = [
  {
    ...PROJECTS_ES[0],
    subtitle: '3D Orbital Observatory & OLAP Engine',
    summary:
      'Interactive 60 FPS WebGL Earth globe co-created with @DiegoArias32 & team, featuring real-time UTC subsolar math and embedded DuckDB columnar OLAP over Parquet.',
    highlights: [
      'Galactic Problem Solver international award (NASA Space Apps Challenge 2026).',
      'Sub-50 ms analytical Parquet queries over hundreds of thousands of rows using .NET 10 + DuckDB.',
      'Resilient NASA ETL pipeline (MODIS/GISTEMP/GRACE) with Polly retries & 3-branch CI/CD.',
    ],
  },
  {
    ...PROJECTS_ES[1],
    subtitle: 'X++ Extensions · DMF/OData · SSRS Reports',
    summary:
      'Enterprise customizations across Sales, Procurement, and Warehouse Management (WHS) adhering strictly to One Version standards with zero overlayering.',
    highlights: [
      'Chain of Command (CoC) & delegate methods extending SalesQuotationTable and PurchTable.',
      'Custom WHSShipmentSalesTableEntity & staging tables for high-volume DMF/OData sync.',
      'Critical transaction debugging (InventTrans, InventDim) inside Visual Studio & SQL Server.',
    ],
    metrics: '6 mos exp · Zero Overlayering',
    architectureFlow: [
      { layer: '01 · UI & Events', component: 'SalesQuotation / PurchTable', detail: 'Form & Table CoC Extensions' },
      { layer: '02 · Integration', component: 'WHSShipmentSalesTableEntity', detail: 'DMF Staging + OData v4 Sync' },
      { layer: '03 · Persistence', component: 'InventTrans · InventDim', detail: 'SQL Server Traceability & SSRS' },
    ],
  },
  {
    ...PROJECTS_ES[2],
    subtitle: 'Production Full-Stack E-Commerce, CRM & Mass ETL',
    summary:
      'Production commercial platform, modular CMS, and network CRM with 2.5D botanical showcase, WhatsApp checkout, printable A4 invoicing, and bulk ETL.',
    highlights: [
      'React 19 + TypeScript + Tailwind v4 + ASP.NET Core (.NET 10) + MySQL 8.0 with 6 hierarchical roles.',
      '27-column ExcelJS .xlsx engine with DataValidation and 2-pass PDF catalog extractor (423 SKUs, SHA-256 cache).',
      'JWT HMAC-SHA256, BotFilter WAF, invisible Honeypot, Law 1581 privacy, and 10,850-session k6 load tests.',
    ],
  },
  {
    ...PROJECTS_ES[3],
    subtitle: 'Production Decoupled React 19 + ASP.NET Core',
    summary:
      'Production commercial platform with full-page admin console, Google Identity SSO, 2-step verification, and anti-bot DevSecOps hardening.',
    highlights: [
      'PBKDF2-SHA256 hashing (100k iterations), invisible Honeypot traps, and IP rate limiting.',
      'Structured Schema.org SEO verified in Google Search Console with direct WhatsApp order routing.',
      'Automated 3-branch GitHub Actions pipeline (development -> qa -> main) deployed on Vercel.',
    ],
  },
  {
    ...PROJECTS_ES[4],
    title: 'SENA Autogestión Portal',
    subtitle: '4-Layer Architecture · WebSockets & Streaming ETL',
    summary:
      'Real-time academic ecosystem for trainee management, streaming Sofia Plus spreadsheet ingestion, and native multiplatform mobile client.',
    highlights: [
      '4-layer Django 5 DRF + Celery Beat + Daphne WebSockets + React 19 + .NET MAUI app.',
      'Row-by-row streaming Excel ETL (openpyxl) with automated audit inconsistency reporting.',
      '2FA authentication and role-based institutional access control.',
    ],
    metrics: '4 Layers · Real-Time WebSockets',
  },
  {
    ...PROJECTS_ES[5],
    subtitle: 'WebGL 3D Reactive Audio + Canvas 2D Fallback',
    summary:
      'Automotive cockpit jukebox featuring a dual FFT Sonar visualizer and seamless automatic hardware fallback for low-resource head units.',
    highlights: [
      'Interactive Three.js 3D scene synchronized in real time with the Web Audio API.',
      'ThreeErrorBoundary automatic downgrade to lightweight Canvas 2D without reload.',
      'Touch-first HUD calibrated for both embedded automotive displays and desktop screens.',
    ],
  },
  {
    ...PROJECTS_ES[6],
    subtitle: 'High-Concurrency ACID Financial Ledger',
    summary:
      'Transactional core banking API built on Java 21 LTS and Spring Boot 3.4 guaranteeing strict ACID consistency, idempotency, and deadlock immunity.',
    highlights: [
      'Double-spend prevention via idempotency keys & pessimistic row locking @Lock(PESSIMISTIC_WRITE).',
      'Deterministic min(A, B) lock ordering preventing deadlocks under concurrent transfers.',
      'Immutable double-entry ledger auditing and domain-driven validation.',
    ],
    architectureFlow: [
      { layer: '01 · API Boundary', component: 'Idempotency-Key Filter', detail: 'Double-spend protection' },
      { layer: '02 · Concurrency', component: 'min(A, B) Lock Ordering', detail: '@Lock(PESSIMISTIC_WRITE) anti-deadlock' },
      { layer: '03 · ACID Ledger', component: 'PostgreSQL + JPA Audit', detail: 'Immutable double-entry records' },
    ],
  },
  {
    ...PROJECTS_ES[7],
    subtitle: 'PHP Commercial Storefront (SENA Productive Project)',
    summary:
      'E-Commerce storefront crafted in PHP + MySQL for a specialty Huila coffee brand with dynamic catalog, shopping cart, and order management.',
    highlights: [
      '6-month productive software engineering project validated by SENA & I.E. Juan XXIII.',
      'Full source code handoff and operational documentation delivered to the business owner.',
    ],
    metrics: '6 mos exp · Production Handoff',
  },
  {
    ...PROJECTS_ES[8],
    subtitle: 'Rust + Tauri v2 · MCP Swarms & AI Gateway',
    summary:
      'Proprietary cybersecurity toolset in Rust (YARA-X, AES-256-GCM, Ed25519) paired with cascading LLM routing and autonomous MCP agent workflows.',
    highlights: [
      'BSCL Antivirus for Windows in Rust + Tauri v2 with PE binary inspection & YARA-X rules.',
      'OpenAI-compatible multi-provider router (Gemini, Groq, OpenRouter) + Swarm QA MCP.',
    ],
    architectureFlow: [
      { layer: '01 · Kernel / EDR', component: 'Rust Engine + YARA-X', detail: 'PE, PDF & App.asar scanning' },
      { layer: '02 · Vault', component: 'AES-256-GCM + Ed25519', detail: 'Encrypted quarantine & OTA signing' },
      { layer: '03 · AI Gateway', component: 'MCP Cascade Router', detail: 'Gemini ➔ Groq ➔ OpenRouter fallback' },
    ],
  },
];
