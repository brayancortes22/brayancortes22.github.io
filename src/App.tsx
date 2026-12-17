import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { HudNavbar } from './components/HudNavbar';
import { RecruiterDrawer } from './components/RecruiterDrawer';
import { ThreeErrorBoundary } from './components/ThreeErrorBoundary';
import { VerticalShowcase } from './components/VerticalShowcase';
import { HERO_FACETS } from './data/heroFacets';
import { getProjects } from './data/projects';
import { HeroStageCanvas } from './scenes/HeroStageCanvas';
import type { HeroFacetId, Locale } from './types/portfolio';

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem('bscl_locale');
      if (saved === 'es' || saved === 'en') return saved;
      return window.navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
    } catch {
      return 'es';
    }
  });
  const [activeFacetId, setActiveFacetId] = useState<HeroFacetId>('fullstack');
  const [autoScroll, setAutoScroll] = useState(false);
  const [webglEnabled, setWebglEnabled] = useState(true);
  const [recruiterOpen, setRecruiterOpen] = useState(false);

  const projects = getProjects(locale);
  const activeFacet = HERO_FACETS.find((f) => f.id === activeFacetId) ?? HERO_FACETS[0];

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('bscl_locale', locale);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [locale]);

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

  const handleWebGLError = useCallback(() => {
    setWebglEnabled(false);
  }, []);

  useEffect(() => {
    if (!autoScroll) return;
    let rafId = 0;

    const step = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setAutoScroll(false);
        return;
      }
      window.scrollBy(0, 1.3);
      rafId = requestAnimationFrame(step);
    };

    const stopOnWheel = () => setAutoScroll(false);
    window.addEventListener('wheel', stopOnWheel, { passive: true });
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', stopOnWheel);
    };
  }, [autoScroll]);

  const themeVars = {
    '--stage-primary': activeFacet.primaryColor,
    '--stage-secondary': activeFacet.secondaryColor,
  } as CSSProperties;

  const fallbackBackdrop = (
    <div
      className="fixed inset-0 z-0 pointer-events-none bg-[#05070C]"
      aria-hidden="true"
    >
      <img
        src="/assets/brayan-backdrop.webp"
        alt=""
        className="w-full h-full object-cover opacity-55"
      />
    </div>
  );

  return (
    <div
      style={themeVars}
      className="stage-theme relative min-h-screen w-full bg-[#05070C] text-[#F8FAFC]"
    >
      {webglEnabled ? (
        <ThreeErrorBoundary fallback={fallbackBackdrop}>
          <HeroStageCanvas
            primaryColor={activeFacet.primaryColor}
            secondaryColor={activeFacet.secondaryColor}
            onWebGLError={handleWebGLError}
          />
        </ThreeErrorBoundary>
      ) : (
        fallbackBackdrop
      )}

      <HudNavbar
        locale={locale}
        autoScroll={autoScroll}
        webglEnabled={webglEnabled}
        onToggleLocale={handleToggleLocale}
        onToggleAutoScroll={() => setAutoScroll((prev) => !prev)}
        onToggleWebGL={() => setWebglEnabled((prev) => !prev)}
        onOpenRecruiter={() => setRecruiterOpen(true)}
      />

      <VerticalShowcase
        projects={projects}
        locale={locale}
        activeFacetId={activeFacetId}
        onChangeFacet={setActiveFacetId}
        onOpenRecruiter={() => setRecruiterOpen(true)}
      />

      <RecruiterDrawer
        open={recruiterOpen}
        locale={locale}
        onClose={() => setRecruiterOpen(false)}
      />
    </div>
  );
}

export default App;
