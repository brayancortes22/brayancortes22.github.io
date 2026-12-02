import { useCallback, useState } from 'react';
import { FallbackGallery2D } from './components/FallbackGallery2D';
import { HudNavbar } from './components/HudNavbar';
import { ProjectInspectorModal } from './components/ProjectInspectorModal';
import { RecruiterDrawer } from './components/RecruiterDrawer';
import { ThreeErrorBoundary } from './components/ThreeErrorBoundary';
import { PROJECTS } from './data/projects';
import { TunnelScene } from './scene/TunnelScene';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPilot, setAutoPilot] = useState(true);
  const [is2DMode, setIs2DMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [recruiterOpen, setRecruiterOpen] = useState(false);

  const handleWebGLError = useCallback(() => {
    setIs2DMode(true);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-[#05070C] text-[#F8FAFC] overflow-hidden select-none">
      <HudNavbar
        projects={PROJECTS}
        activeIndex={activeIndex}
        autoPilot={autoPilot}
        is2DMode={is2DMode}
        onToggleAutoPilot={() => setAutoPilot((prev) => !prev)}
        onToggle2DMode={() => setIs2DMode((prev) => !prev)}
        onSelectIndex={(idx) => setActiveIndex(idx)}
        onOpenProject={(project) => setSelectedProject(project)}
        onOpenRecruiter={() => setRecruiterOpen(true)}
      />

      {is2DMode ? (
        <FallbackGallery2D projects={PROJECTS} onSelectProject={setSelectedProject} />
      ) : (
        <ThreeErrorBoundary
          fallback={<FallbackGallery2D projects={PROJECTS} onSelectProject={setSelectedProject} />}
        >
          <TunnelScene
            projects={PROJECTS}
            autoPilot={autoPilot}
            selectedProject={selectedProject}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            onSelectProject={setSelectedProject}
            onWebGLError={handleWebGLError}
          />
        </ThreeErrorBoundary>
      )}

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
