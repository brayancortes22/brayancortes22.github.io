import { useCallback, useEffect, useState } from 'react';
import { HudNavbar } from './components/HudNavbar';
import { RecruiterDrawer } from './components/RecruiterDrawer';
import { ThreeErrorBoundary } from './components/ThreeErrorBoundary';
import { VerticalShowcase } from './components/VerticalShowcase';
import { getProjects } from './data/projects';
import type { Locale } from './types/portfolio';
import { TornadoBackground } from './scene/TornadoBackground';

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
  const [autoScroll, setAutoScroll] = useState(false);
  const [webglEnabled, setWebglEnabled] = useState(true);
  const [recruiterOpen, setRecruiterOpen] = useState(false);

  const projects = getProjects(locale);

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

  // Optional user-triggered smooth vertical auto-scroll (OFF by default)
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

  return (
    <div className="relative min-h-screen w-full bg-[#05070C] text-[#F8FAFC]">
      {webglEnabled && (
        <ThreeErrorBoundary fallback={null}>
          <TornadoBackground onWebGLError={handleWebGLError} />
        </ThreeErrorBoundary>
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
