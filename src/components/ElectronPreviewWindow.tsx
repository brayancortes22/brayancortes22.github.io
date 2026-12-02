import { useState } from 'react';
import { ExternalLink, Github, Monitor, MousePointerClick, Smartphone, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ElectronPreviewWindowProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

/**
 * Widescreen Apple/Electron-style window displaying a crisp full-width HD preview
 * of the deployed Vercel app, mounting the live interactive iframe strictly on demand.
 */
export function ElectronPreviewWindow({ project, onInspect }: ElectronPreviewWindowProps) {
  const [liveMounted, setLiveMounted] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <article className="glass-panel rounded-3xl overflow-hidden transition-all duration-500 hover:border-sky-400/45 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
      {/* Apple / Electron Window Titlebar */}
      <div className="px-4 py-3 bg-[#0D1322]/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
          <span className="ml-2 font-mono text-xs text-sky-400 hidden sm:inline">
            {project.indexLabel} · {project.category}
          </span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-white/10 max-w-xs sm:max-w-md overflow-hidden">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="font-mono text-[11px] text-slate-300 truncate">
            {project.liveUrl ?? `bscl://architecture/${project.id}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {liveMounted && (
            <>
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
            </>
          )}

          {project.liveUrl && project.embeddable && (
            <button
              type="button"
              onClick={() => setLiveMounted((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                liveMounted
                  ? 'bg-rose-500/20 border border-rose-400/40 text-rose-200 hover:bg-rose-500/30'
                  : 'bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30'
              }`}
            >
              {liveMounted ? <X className="w-3.5 h-3.5" /> : <MousePointerClick className="w-3.5 h-3.5" />}
              <span>{liveMounted ? 'Cerrar Vivo' : 'Interactuar en Vivo'}</span>
            </button>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs text-slate-200 transition"
              title="Abrir web oficial en pestaña nueva"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Abrir Web</span>
            </a>
          )}
        </div>
      </div>

      {/* Widescreen Preview Viewport (Full 16:10 HD Screenshot or On-Demand Live Iframe) */}
      {project.liveUrl && project.embeddable && (
        <div className="relative w-full aspect-[16/10] max-h-[600px] bg-[#04060D] flex items-center justify-center overflow-hidden group">
          {liveMounted ? (
            <iframe
              src={project.liveUrl}
              title={project.title}
              className={`h-full bg-white transition-all duration-300 ${
                viewportMode === 'mobile'
                  ? 'w-[390px] rounded-2xl border border-white/15 shadow-2xl my-3'
                  : 'w-full border-0'
              }`}
            />
          ) : (
            <>
              {project.previewImage && (
                <img
                  src={project.previewImage}
                  alt={`Vista previa de ${project.title}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
                  loading="lazy"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080C17] via-[#080C17]/40 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLiveMounted(true)}
                  className="glass-panel-active px-4 py-2 rounded-full text-xs font-semibold text-sky-200 flex items-center gap-2 hover:scale-105 transition cursor-pointer"
                >
                  <MousePointerClick className="w-3.5 h-3.5 text-sky-400" />
                  Interactuar en Vivo aquí
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Project Summary & Architecture Footer */}
      <div className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 bg-[#080C17]/95">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-sky-300">
              {project.metrics}
            </span>
          </div>
          <p className="text-sm text-sky-300/90 font-medium mb-2">{project.subtitle}</p>
          <p className="text-sm text-slate-300 leading-relaxed mb-3">{project.summary}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white transition cursor-pointer"
          >
            Ver Arquitectura
          </button>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
