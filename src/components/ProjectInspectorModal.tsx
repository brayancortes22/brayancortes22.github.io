import { useEffect, useState } from 'react';
import { ExternalLink, Github, Monitor, Smartphone, X, Cpu } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectInspectorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectInspectorModal({ project, onClose }: ProjectInspectorModalProps) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspector de ${project.title}`}
    >
      <div className="glass-panel-active w-full max-w-6xl max-h-[92vh] rounded-3xl overflow-hidden flex flex-col lg:flex-row">
        {/* Left Info Panel */}
        <div className="w-full lg:w-[380px] shrink-0 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span
                className="font-mono text-xs px-2.5 py-1 rounded-full border"
                style={{
                  color: project.accentColor,
                  borderColor: `${project.accentColor}55`,
                  backgroundColor: `${project.accentColor}15`,
                }}
              >
                {project.indexLabel} · {project.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
                aria-label="Cerrar inspector"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="text-2xl font-extrabold text-white tracking-tight mb-1">{project.title}</h2>
            <p className="text-sm font-medium text-sky-300 mb-4">{project.subtitle}</p>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">{project.summary}</p>

            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
              Arquitectura & Logros
            </h3>
            <ul className="space-y-2 mb-6">
              {project.highlights.map((item) => (
                <li key={item} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-sky-400 mt-0.5">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Stack</h3>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs transition"
              >
                <ExternalLink className="w-4 h-4" />
                Abrir en Vivo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/10 transition"
              >
                <Github className="w-4 h-4" />
                Código GitHub
              </a>
            )}
          </div>
        </div>

        {/* Right Real-Time Live Preview */}
        <div className="flex-1 bg-[#030509] flex flex-col min-h-[340px] lg:min-h-[560px]">
          {project.liveUrl && project.embeddable ? (
            <>
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-xs text-slate-300 truncate max-w-[240px] sm:max-w-md">
                    {project.liveUrl}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    className={`p-1.5 rounded-lg cursor-pointer transition ${
                      viewportMode === 'desktop' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-white'
                    }`}
                    title="Vista Desktop"
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    className={`p-1.5 rounded-lg cursor-pointer transition ${
                      viewportMode === 'mobile' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-white'
                    }`}
                    title="Vista Mobile"
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-center p-3 overflow-hidden">
                <iframe
                  src={project.liveUrl}
                  title={`Vista en vivo de ${project.title}`}
                  className={`h-full rounded-xl border border-white/10 bg-white transition-all duration-300 ${
                    viewportMode === 'mobile' ? 'w-[390px]' : 'w-full'
                  }`}
                  loading="lazy"
                />
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 border"
                style={{
                  borderColor: `${project.accentColor}44`,
                  backgroundColor: `${project.accentColor}15`,
                }}
              >
                <Cpu className="w-8 h-8" style={{ color: project.accentColor }} />
              </div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
                {project.metrics}
              </p>
              <h4 className="text-lg font-bold text-white mb-2">
                Arquitectura Backend / Empresarial
              </h4>
              <p className="text-sm text-slate-400 max-w-md">
                Este proyecto opera como motor analítico, API transaccional o personalización ERP interna.
                Puedes revisar su código fuente o arquitectura en el panel izquierdo.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
