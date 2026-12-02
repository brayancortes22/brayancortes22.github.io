import { FileText, Pause, Play, Layers, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface HudNavbarProps {
  projects: ProjectItem[];
  activeIndex: number;
  autoPilot: boolean;
  is2DMode: boolean;
  onToggleAutoPilot: () => void;
  onToggle2DMode: () => void;
  onSelectIndex: (idx: number) => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenRecruiter: () => void;
}

export function HudNavbar({
  projects,
  activeIndex,
  autoPilot,
  is2DMode,
  onToggleAutoPilot,
  onToggle2DMode,
  onSelectIndex,
  onOpenProject,
  onOpenRecruiter,
}: HudNavbarProps) {
  const currentProject = projects[activeIndex] ?? projects[0];

  return (
    <>
      {/* Top Floating HUD */}
      <header className="fixed top-4 left-4 right-4 z-30 flex items-center justify-between gap-3 pointer-events-none">
        <div className="glass-panel pointer-events-auto rounded-2xl px-4 py-2.5 flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_12px_#38BDF8]" />
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400">
              BSCL // SPATIAL PORTFOLIO
            </p>
            <p className="text-xs text-slate-300 hidden sm:block">
              Brayan Cortés · Full-Stack, Dynamics 365 & AI
            </p>
          </div>
        </div>

        <nav className="glass-panel pointer-events-auto rounded-2xl p-1.5 flex items-center gap-1.5">
          {!is2DMode && (
            <button
              type="button"
              onClick={onToggleAutoPilot}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition hover:bg-white/10 text-slate-200 cursor-pointer"
              title="Activar o pausar viaje automático por el túnel"
            >
              {autoPilot ? <Pause className="w-3.5 h-3.5 text-sky-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
              <span className="hidden md:inline">{autoPilot ? 'Pausar Vuelo' : 'Auto-Piloto'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggle2DMode}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition hover:bg-white/10 text-slate-200 cursor-pointer"
            title="Alternar entre Túnel 3D y Galería 2D"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden md:inline">{is2DMode ? 'Modo Túnel 3D' : 'Vista 2D'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenRecruiter}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30 transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Perfil & CVs</span>
          </button>
        </nav>
      </header>

      {/* Bottom Spatial Dock (3D Mode Only) */}
      {!is2DMode && (
        <footer className="fixed bottom-4 left-4 right-4 z-30 flex flex-col items-center gap-2.5 pointer-events-none">
          <div className="glass-panel pointer-events-auto rounded-2xl px-4 py-2.5 flex items-center gap-4 max-w-full overflow-x-auto">
            <button
              type="button"
              onClick={() => onOpenProject(currentProject)}
              className="flex items-center gap-2 text-left group cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4 text-sky-400 group-hover:rotate-12 transition" />
              <div>
                <p className="text-[11px] font-mono text-sky-400 uppercase tracking-wider">
                  Enfocado · {currentProject.indexLabel}
                </p>
                <p className="text-xs font-semibold text-white group-hover:text-sky-300 transition">
                  {currentProject.title} — Clic para Zoom
                </p>
              </div>
            </button>

            <div className="h-6 w-px bg-white/10 hidden sm:block" />

            <div className="hidden sm:flex items-center gap-1">
              {projects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-sky-400/25 text-sky-200 border border-sky-400/50'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {proj.indexLabel}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[11px] font-mono text-slate-400/80 tracking-wide">
            Scroll o Flechas para viajar en loop infinito · Clic en un portal para inspeccionar en tiempo real
          </p>
        </footer>
      )}
    </>
  );
}
