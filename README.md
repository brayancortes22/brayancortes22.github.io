# BSCL Spatial 3D Portfolio (`bscl-portfolio`)

Portafolio digital interactivo de **Brayan Stid Cortés Lombana (`bscl`)** construido con **React 19, TypeScript, Tailwind CSS y Three.js (WebGL)**.

## Características Principales
- **Túnel Espacial 3D en Loop Infinito:** Desplazamiento continuo por el eje Z mediante scroll, teclado, táctil o Auto-Piloto a 60 FPS.
- **Acercamiento de Cámara + Live Preview:** Al seleccionar un portal, la cámara realiza un *dolly-in* y abre un visor interactivo con `<iframe>` bajo demanda para proyectos en producción (`Accesorios Lilís`, `Autogestión SENA`, `CarBeat v2.2`).
- **Fallback Automático 2D (`ThreeErrorBoundary`):** Degradación elegante a galería 2D de alto contraste si el dispositivo no soporta WebGL.
- **Panel Ejecutivo & Descarga de CVs:** Descarga directa de las 3 hojas de vida oficiales (Visual, ATS General, ATS Dynamics 365 F&O) y formulario con trampa Honeypot anti-bots.

## Comandos
```bash
npm install
npm run dev
npm run lint
npm run build
```

## Estrategia de Ramas
`development` ➔ `qa` ➔ `main`
