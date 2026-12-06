import type { Locale, ProjectItem } from '../types/portfolio';

const PROJECTS_ES: ProjectItem[] = [
  {
    id: 'nasa-trend-detective',
    indexLabel: '01',
    title: 'NASA Earth System Trend Detective',
    subtitle: 'Observatorio Orbital 3D & Motor OLAP',
    category: '3D & OLAP',
    year: '2026',
    summary:
      'Globo terráqueo interactivo en WebGL a 60 FPS co-creado con @DiegoArias32 y equipo, con punto subsolar UTC y motor analítico columnar DuckDB sobre Parquet.',
    highlights: [
      'Reconocimiento internacional Galactic Problem Solver (NASA Space Apps 2026).',
      'Consultas analíticas sobre cientos de miles de registros en < 50 ms con .NET 10 + DuckDB.',
      'Pipeline ETL para datasets MODIS/GISTEMP/GRACE con resiliencia Polly y CI/CD en 3 ramas.',
    ],
    stack: ['.NET 10', 'DuckDB', 'Three.js', 'React 19', 'Parquet', 'Polly'],
    accentColor: '#38BDF8',
    liveUrl: 'https://nasa-earth-trend-detective.vercel.app/',
    repoUrl: 'https://github.com/brayancortes22',
    embeddable: true,
    previewImage: '/previews/nasa.png',
    metrics: '< 50 ms OLAP · 60 FPS WebGL',
  },
  {
    id: 'dynamics-365-srf',
    indexLabel: '02',
    title: 'Microsoft Dynamics 365 F&O — SRF',
    subtitle: 'Extensiones X++ · DMF/OData · Reportes SSRS',
    category: 'ERP & Enterprise',
    year: '2025 – 2026',
    summary:
      'Personalizaciones empresariales sobre módulos de Ventas, Adquisiciones y Almacenes (WHS) cumpliendo el estándar One Version sin overlayering.',
    highlights: [
      'Chain of Command (CoC) y métodos delegados sobre SalesQuotationTable y PurchTable.',
      'Extensión de WHSShipmentSalesTableEntity y staging tables para cargas masivas DMF.',
      'Trazabilidad de transacciones críticas (InventTrans, InventDim) en Visual Studio y SQL Server.',
    ],
    stack: ['X++', 'Dynamics 365 F&O', 'SSRS', 'DMF / OData', 'SQL Server', 'Visual Studio'],
    accentColor: '#60A5FA',
    metrics: '6 meses exp · Zero Overlayering',
  },
  {
    id: 'accesorios-lilis',
    indexLabel: '03',
    title: 'Accesorios Lilís E-Commerce & CMS',
    subtitle: 'Full-Stack React 19 + ASP.NET Core en Producción',
    category: 'Full-Stack',
    year: '2026',
    summary:
      'Plataforma comercial desacoplada con panel administrativo full-page, autenticación Google Identity SSO, 2 pasos y blindaje DevSecOps anti-bots.',
    highlights: [
      'Hashing PBKDF2-SHA256 (100k iteraciones), trampas Honeypot invisibles y Rate Limiting.',
      'SEO estructurado Schema.org verificado en Google Search Console y tracking por WhatsApp.',
      'Pipeline CI/CD en GitHub Actions (development -> qa -> main) desplegado en Vercel.',
    ],
    stack: ['React 19', 'TypeScript', 'ASP.NET Core', 'EF Core', 'Tailwind', 'Vercel'],
    accentColor: '#F472B6',
    liveUrl: 'https://accesorios-lilis-2026.vercel.app',
    repoUrl: 'https://github.com/brayancortes22/accesorios-lilis',
    embeddable: true,
    previewImage: '/previews/lilis.png',
    metrics: 'Live in Prod · PBKDF2 100k',
  },
  {
    id: 'autogestion-sena',
    indexLabel: '04',
    title: 'Portal Autogestión SENA',
    subtitle: 'Arquitectura 4 Capas · WebSockets & ETL Streaming',
    category: 'Full-Stack',
    year: '2025 – 2026',
    summary:
      'Ecosistema académico en tiempo real para gestión de aprendices, sincronización masiva de planillas Sofia Plus y cliente móvil multiplataforma.',
    highlights: [
      'Backend Django 5 + Celery Beat + Daphne WebSockets + React 19 + app .NET MAUI.',
      'Pipeline ETL en streaming con validación fila por fila (openpyxl) y reportes de auditoría.',
      'Autenticación 2FA y control granular de permisos por rol institucional.',
    ],
    stack: ['Django 5', 'Python 3.12', 'WebSockets', 'Celery', 'React 19', '.NET MAUI'],
    accentColor: '#34D399',
    liveUrl: 'https://autogestion-sena.vercel.app',
    repoUrl: 'https://github.com/brayancortes22',
    embeddable: true,
    previewImage: '/previews/sena.png',
    metrics: '4 Capas · Real-Time WebSockets',
  },
  {
    id: 'carbeat-jukebox',
    indexLabel: '05',
    title: 'CarBeat v2.2 Automotive Jukebox',
    subtitle: 'Audio Reactivo 3D WebGL + Fallback Canvas 2D',
    category: '3D & OLAP',
    year: '2026',
    summary:
      'Reproductor multimedia de cabina automotriz con visualizador espacial Sonar Ya Dual y degradación elegante automática para hardware modesto.',
    highlights: [
      'Escena Three.js interactiva sincronizada con Web Audio API en tiempo real.',
      'ThreeErrorBoundary con fallback automático a Canvas 2D nativo sin interrupciones.',
      'Interfaz táctil optimizada para pantallas automotrices de baja y alta resolución.',
    ],
    stack: ['Three.js', 'Web Audio API', 'Canvas 2D', 'React', 'TypeScript'],
    accentColor: '#A78BFA',
    liveUrl: 'https://carbeat-pi.vercel.app',
    repoUrl: 'https://github.com/brayancortes22',
    embeddable: true,
    previewImage: '/previews/carbeat.png',
    metrics: '60 FPS · Adaptive 3D/2D',
  },
  {
    id: 'banking-core-api',
    indexLabel: '06',
    title: 'Banking Core Transactional API',
    subtitle: 'Ledger Financiero de Alta Concurrencia',
    category: 'ERP & Enterprise',
    year: '2026',
    summary:
      'API bancaria transaccional en Java 21 LTS y Spring Boot 3.4 con garantía de consistencia ACID, idempotencia y control de concurrencia.',
    highlights: [
      'Prevención de doble gasto mediante llaves de idempotencia y bloqueo pesimista @Lock(PESSIMISTIC_WRITE).',
      'Ordenamiento determinístico min(A, B) anti-deadlock con PostgreSQL y Spring Data JPA.',
      'Manejo estricto de excepciones de dominio y auditoría inmutable de movimientos.',
    ],
    stack: ['Java 21 LTS', 'Spring Boot 3.4', 'PostgreSQL', 'JPA', 'Clean Architecture'],
    accentColor: '#FBBF24',
    repoUrl: 'https://github.com/brayancortes22',
    metrics: 'ACID Ledger · Idempotency',
  },
  {
    id: 'algeri-coffee-php',
    indexLabel: '07',
    title: 'Algeri Coffee E-Commerce',
    subtitle: 'Plataforma Comercial PHP (Proyecto Productivo SENA)',
    category: 'Full-Stack',
    year: '2023',
    summary:
      'Tienda virtual desarrollada en PHP para comercialización de café con catálogo dinámico, carrito de compras y gestión de pedidos.',
    highlights: [
      'Proyecto productivo de 6 meses validado por el SENA y la I.E. Juan XXIII.',
      'Entrega íntegra de código fuente y documentación funcional al propietario de la marca.',
    ],
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    accentColor: '#FB923C',
    metrics: '6 meses exp · Entrega Prod',
  },
  {
    id: 'smart-ai-router',
    indexLabel: '08',
    title: 'Smart AI Router & BSCL Antivirus',
    subtitle: 'Rust + Tauri v2 · Enjambres MCP & Gateway IA',
    category: 'AI & Architecture',
    year: '2026',
    summary:
      'Infraestructura propia de ciberseguridad en Rust (YARA-X, AES-256-GCM, Ed25519) junto a ruteo cascada de LLMs y servidores MCP.',
    highlights: [
      'BSCL Antivirus Windows User-Space en Rust + Tauri v2 con inspección PE y YARA-X.',
      'Gateway OpenAI-compatible multi-proveedor (Gemini, Groq, OpenRouter) + Swarm QA MCP.',
    ],
    stack: ['Rust', 'Tauri v2', 'YARA-X', 'MCP Protocol', 'TypeScript', 'LLM Routing'],
    accentColor: '#2DD4BF',
    repoUrl: 'https://github.com/brayancortes22/bscl-antivirus',
    metrics: 'Rust EDR · Multi-LLM MCP',
  },
];

const PROJECTS_EN: ProjectItem[] = [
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
  },
  {
    ...PROJECTS_ES[2],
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
    ...PROJECTS_ES[3],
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
    ...PROJECTS_ES[4],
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
    ...PROJECTS_ES[5],
    subtitle: 'High-Concurrency ACID Financial Ledger',
    summary:
      'Transactional core banking API built on Java 21 LTS and Spring Boot 3.4 guaranteeing strict ACID consistency, idempotency, and deadlock immunity.',
    highlights: [
      'Double-spend prevention via idempotency keys & pessimistic row locking @Lock(PESSIMISTIC_WRITE).',
      'Deterministic min(A, B) lock ordering preventing deadlocks under concurrent transfers.',
      'Immutable double-entry ledger auditing and domain-driven validation.',
    ],
  },
  {
    ...PROJECTS_ES[6],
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
    ...PROJECTS_ES[7],
    subtitle: 'Rust + Tauri v2 · MCP Swarms & AI Gateway',
    summary:
      'Proprietary cybersecurity toolset in Rust (YARA-X, AES-256-GCM, Ed25519) paired with cascading LLM routing and autonomous MCP agent workflows.',
    highlights: [
      'BSCL Antivirus for Windows in Rust + Tauri v2 with PE binary inspection & YARA-X rules.',
      'OpenAI-compatible multi-provider router (Gemini, Groq, OpenRouter) + Swarm QA MCP.',
    ],
  },
];

export function getProjects(locale: Locale): ProjectItem[] {
  return locale === 'en' ? PROJECTS_EN : PROJECTS_ES;
}
