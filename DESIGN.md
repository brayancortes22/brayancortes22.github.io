# Design System — BSCL Spatial Portfolio (`bscl-portfolio`)

## 1. Visual Identity & Aesthetic
- **Theme:** Dark Obsidian Curatorial + Layered 3D (`#05070C`)
- **Background Primary:** `#05070C` (`html, body` base paint rule — zero first-paint flash)
- **Surface Glass (`.specular-glass`):** `rgba(12, 16, 28, 0.72)` with `backdrop-filter: blur(22px) saturate(1.35)` and dual `inset` specular rim highlights (`rgba(255,255,255,0.2)` top / `0.06` bottom)
- **Curatorial Cards (`.curatorial-card` + `.card-glow-mesh`):** Ambient radial color bleed driven by each project's `accentColor` (zero mock OS window chrome)
- **Dynamic Facet Tokens (`@property` + `color-mix(in oklab)`):**
  - Full-Stack & AI: `#38BDF8` / `#818CF8`
  - Dynamics 365 F&O: `#34D399` / `#38BDF8`
  - 3D WebGL & Games: `#A78BFA` / `#F472B6`

## 2. Typography
- **Editorial Wordmark:** `'Syne', 'Plus Jakarta Sans', sans-serif` (`font-editorial`, weights `700/800`)
- **UI & Body:** `'Plus Jakarta Sans', system-ui, sans-serif`
- **Monospace / Telemetry:** `'JetBrains Mono', monospace`

## 3. Architecture & Section Rhythm
- **Single WebGL Context (`HeroStageScene`):** GPU curl-orbit `THREE.Points` vertex/fragment shader (`particleFieldShader.ts`) with `dpr <= 1.75`, `ResizeObserver`, `IntersectionObserver` + `document.hidden` pause, `webglcontextlost` recovery, and full `.dispose()`.
- **Z-Depth Portrait Sandwich (`HeroParticleVariant`):** `z-10` giant `Syne` wordmark (`BRAYAN CORTÉS`) moving inversely via rAF `--px`/`--py` parallax → `z-20` Nano Banana RGBA cutout (`brayan-cutout.webp`) with `perspective(1200px)` magnetic 3D tilt → `z-30` `.specular-glass` identity dock.
- **Tech Stack Marquee (`TechStackMarquee`):** Continuous horizontal stack strip with `mask-image` edge fades and `prefers-reduced-motion` static fallback.
- **Split Editorial Project Showcase (`ProjectFilterBar` + `ProjectSplitRow`):** Sticky category filter bar (`Todos`, `3D & OLAP`, `Full-Stack`, `ERP & Enterprise`, `AI & Architecture`) paired with 4/8 split cards: technical architecture on the left and live interactive `<iframe>` (Desktop/Mobile) or 3-layer architectural diagrams (`ArchitectureBlueprint`) on the right.
- **Executive Profile, Experience & Drawer:** Timeline + SENA degrees + Resume Vault featuring `brayan-studio-portrait.webp` + clean hairline `RecruiterDrawer` (`Escape` & backdrop dismiss + Honeypot contact form) + `PortfolioFooter`.
