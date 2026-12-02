import { useState } from 'react';
import { ExternalLink, Github, Monitor, MousePointerClick, Smartphone, Terminal, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectSplitRowProps {
  project: ProjectItem;
}

/**
 * Apple-style 2-column split row:
 * Left: Project card with architecture highlights, stack, and links.
 * Right: Widescreen Mini-Electron live preview (HD screenshot + on-demand iframe) or interactive telemetry panel.
 */
export function ProjectSplitRow({ project }: ProjectSplitRowProps) {
  const [liveMounted, setLiveMounted] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <article className="grid lg:grid-cols-12 gap-6 items-stretch">
      {/* LEFT: Project Details Card (5 cols) */}
      <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-sky-400/40 transition-all duration-300">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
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
            <span className="font-mono text-xs text-slate-400">{project.year}</span>
          </div>

          <h3 className="text-2xl font-extrabold text-white tracking-tight mb-1">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-sky-300 mb-3">{project.subtitle}</p>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">{project.summary}</p>

          <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
            Arquitectura & Logros
          </h4>
          <ul className="space-y-1.5 mb-5">
            {project.highlights.map((item) => (
              <li key={item} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                <span className="text-sky-400 mt-0.5">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Abrir Web Oficial
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-xs transition"
              >
                <Github className="w-3.5 h-3.5" />
                Código GitHub
              </a>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: Live Mini-Electron Window or Architecture Telemetry (7 cols) */}
      <div className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden flex flex-col shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        {/* Mini-Electron Titlebar */}
        <div className="px-4 py-2.5 bg-[#0D1322]/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-white/10 max-w-[260px] sm:max-w-sm overflow-hidden">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="font-mono text-[11px] text-slate-300 truncate">
              {project.liveUrl ?? `bscl://architecture/${project.id}`}
            </span>
          </div>

          <div className="flex items-center gap-1">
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
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  className={`p-1.5 rounded-lg cursor-pointer transition ${
                    viewportMode === 'mobile' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Vista Mobile"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            {project.liveUrl && project.embeddable && (
              <button
                type="button"
                onClick={() => setLiveMounted((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  liveMounted
                    ? 'bg-rose-500/20 border border-rose-400/40 text-rose-200'
                    : 'bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30'
                }`}
              >
                {liveMounted ? <X className="w-3 h-3" /> : <MousePointerClick className="w-3 h-3" />}
                <span>{liveMounted ? 'Cerrar Vivo' : 'Interactuar en Vivo'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Preview Body */}
        {project.liveUrl && project.embeddable ? (
          <div className="relative flex-1 min-h-[380px] sm:min-h-[430px] bg-[#04060D] flex items-center justify-center overflow-hidden group">
            {liveMounted ? (
              <iframe
                src={project.liveUrl}
                title={project.title}
                className={`h-full min-h-[430px] bg-white transition-all duration-300 ${
                  viewportMode === 'mobile'
                    ? 'w-[375px] rounded-2xl border border-white/15 shadow-2xl my-2'
                    : 'w-full border-0'
                }`}
              />
            ) : (
              <>
                {project.previewImage && (
                  <img
                    src={project.previewImage}
                    alt={`Vista previa de ${project.title}`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080C17]/90 to-transparent pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setLiveMounted(true)}
                  className="absolute bottom-4 right-4 glass-panel-active px-4 py-2 rounded-full text-xs font-semibold text-sky-200 flex items-center gap-2 hover:scale-105 transition cursor-pointer"
                >
                  <MousePointerClick className="w-3.5 h-3.5 text-sky-400" />
                  Interactuar en Vivo aquí
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="flex-1 min-h-[360px] p-6 sm:p-8 flex flex-col justify-between bg-[#050811]">
            <div className="flex items-center justify-between">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                style={{
                  borderColor: `${project.accentColor}44`,
                  backgroundColor: `${project.accentColor}15`,
                }}
              >
                <Terminal className="w-6 h-6" style={{ color: project.accentColor }} />
              </div>
              <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sky-300">
                {project.metrics}
              </span>
            </div>

            <div className="my-6 rounded-2xl bg-black/50 border border-white/10 p-4 font-mono text-xs text-slate-300 space-y-2">
              <p className="text-sky-400">$ inspect --module {project.id}</p>
              <p className="text-emerald-400">✓ Estado: Arquitectura Verificada en Producción / Empresarial</p>
              {project.highlights.map((h, i) => (
                <p key={h} className="text-slate-300">
                  [{i + 1}] {h}
                </p>
              ))}
            </div>

            <p className="text-xs font-mono text-slate-500">
              Proyecto de arquitectura backend / ERP / integración empresarial sin interfaz pública web.
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
