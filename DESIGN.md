# Design System — BSCL Spatial Portfolio (`bscl-portfolio`)

## 1. Visual Identity & Aesthetic
- **Theme:** Dark Obsidian Tech (Linear / Raycast / Vercel / Awwwards Spatial)
- **Background Primary:** `#05070C` (Deep Space Obsidian)
- **Surface Glass:** `rgba(12, 16, 28, 0.72)` with `backdrop-filter: blur(20px)`
- **Border Subtle:** `1px solid rgba(255, 255, 255, 0.08)`
- **Border Active / Glow:** `1px solid rgba(56, 189, 248, 0.45)` + `0 0 24px rgba(56, 189, 248, 0.16)`
- **Primary Accent:** `#38BDF8` (Electric Sky Cyan)
- **Secondary Accent:** `#818CF8` (Indigo Violet)
- **Success / Live Status:** `#10B981` (Emerald)
- **Text Primary:** `#F8FAFC`
- **Text Muted:** `#94A3B8`

## 2. Typography
- **Display & UI:** `'Plus Jakarta Sans', 'Inter', system-ui, sans-serif`
- **Monospace / Telemetry / Badges:** `'JetBrains Mono', monospace`
- **Scale:**
  - Hero Title: `clamp(2rem, 4vw, 3.5rem)` (`font-weight: 800`, `letter-spacing: -0.03em`)
  - HUD / Badges: `0.75rem` uppercase tracking `0.08em`

## 3. Spatial & Motion Rules (60 FPS)
- **3D Z-Axis Tunnel:** Infinite modular loop along Z-axis (`-Z` depth) with smooth lerp interpolation (`0.08` damping).
- **Camera Dolly-In:** Smooth transition to target portal coordinates upon selection, locking tunnel scroll while inspecting live preview.
- **Spacing Grid:** Strict multiples of `4px` / `8px` (`gap-2`, `gap-4`, `p-6`).
- **Accessibility:**
  - `prefers-reduced-motion` support.
  - Full keyboard navigation (`ArrowUp`/`ArrowDown` for depth, `Escape` to close modals).
  - Automatic 2D Grid Fallback (`ThreeErrorBoundary`) if WebGL context is unavailable.
