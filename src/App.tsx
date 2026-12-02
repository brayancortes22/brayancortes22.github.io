import { useCallback, useEffect, useState } from 'react';
import { HudNavbar } from './components/HudNavbar';
import { ProjectInspectorModal } from './components/ProjectInspectorModal';
import { RecruiterDrawer } from './components/RecruiterDrawer';
import { ThreeErrorBoundary } from './components/ThreeErrorBoundary';
import { VerticalShowcase } from './components/VerticalShowcase';
import { PROJECTS } from './data/projects';
import { TornadoBackground } from './scene/TornadoBackground';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const [autoScroll, setAutoScroll] = useState(false);
  const [webglEnabled, setWebglEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [recruiterOpen, setRecruiterOpen] = useState(false);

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
        autoScroll={autoScroll}
        onToggleAutoScroll={() => setAutoScroll((prev) => !prev)}
        onOpenRecruiter={() => setRecruiterOpen(true)}
      />

      <VerticalShowcase
        projects={PROJECTS}
        onInspectProject={setSelectedProject}
        onOpenRecruiter={() => setRecruiterOpen(true)}
      />

      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <RecruiterDrawer
        open={recruiterOpen}
        onClose={() => setRecruiterOpen(false)}
      />
    </div>
  );
}

export default App;
