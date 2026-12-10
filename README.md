# BSCL Spatial 3D Portfolio (`bscl-portfolio`)

Portafolio web interactivo de **Brayan Stid Cortés Lombana (`bscl`)** construido con **React 19, TypeScript, Tailwind CSS v4 y Three.js (WebGL / GLSL)** aplicando el sistema curatorial y de capas 3D definido en `.agents/skills/cinematic-3d-web`.

## Arquitectura Visual & 3D
- **Pipeline de Retrato por Capas (Nano Banana + `ffmpeg`):** Retrato de estudio optimizado (`brayan-studio-portrait.webp`) separado en placa de fondo (`brayan-backdrop.webp`) y silueta RGBA transparente (`brayan-cutout.webp`) para composición Z-Depth sin artefactos.
- **Hero Z-Depth + Partículas GPU (`HeroStageScene` + `particleFieldShader.ts`):** Campo de partículas 3D animado en Vertex/Fragment Shader detrás de tipografía editorial `Syne`, retrato en primer plano con parallax magnético rAF y selector de especialidades con morphing CSS `@property` + `color-mix(in oklab)`.
- **Galería Split Editorial (`ProjectFilterBar` + `ProjectSplitRow`):** Barra sticky con filtros por categoría, resplandor `.card-glow-mesh`, visor interactivo Desktop/Mobile bajo demanda y diagramas arquitectónicos por capas (`ArchitectureBlueprint`) para sistemas backend/ERP.
- **Trayectoria, Vault de CVs & Drawer Ejecutivo:** Marquee de stack técnico, línea temporal de experiencia, bóveda de CVs en PDF con retrato de estudio, `RecruiterDrawer` con separadores limpios y trampa Honeypot anti-bots.
- **Resiliencia y Accesibilidad:** `HudNavbar` adaptativa en scroll, pausa WebGL fuera de viewport (`IntersectionObserver`), recuperación ante `webglcontextlost`, `prefers-reduced-motion` y fallback 2D con `ThreeErrorBoundary`.

## Comandos
```bash
npm install
npm run dev
npm run lint
npm run build
```

## Estrategia de Ramas
`development` ➔ `qa` ➔ `main`
