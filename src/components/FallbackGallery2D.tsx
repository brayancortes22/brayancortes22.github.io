import { ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface FallbackGallery2DProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function FallbackGallery2D({ projects, onSelectProject }: FallbackGallery2DProps) {
  return (
    <main className="fixed inset-0 overflow-y-auto pt-24 pb-16 px-4 sm:px-8 bg-[#05070C]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="font-mono text-xs text-sky-400 uppercase tracking-widest mb-2">
            Catálogo Completo · Vista 2D de Alto Contraste
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Proyectos & Arquitectura de Software
          </h1>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="glass-panel rounded-2xl p-5 text-left hover:border-sky-400/50 transition group flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs" style={{ color: project.accentColor }}>
                    {project.indexLabel} · {project.category}
                  </span>
                  {project.liveUrl && (
                    <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      LIVE
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-white group-hover:text-sky-300 transition mb-1">
                  {project.title}
                </h2>
                <p className="text-xs text-sky-400/90 mb-2">{project.subtitle}</p>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">{project.summary}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <span className="font-mono text-[11px] text-slate-400">{project.metrics}</span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-400 transition" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
