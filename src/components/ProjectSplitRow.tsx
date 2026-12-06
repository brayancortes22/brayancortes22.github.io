import { useState } from 'react';
import { ExternalLink, Github, Monitor, MousePointerClick, Smartphone, Terminal, X } from 'lucide-react';
import type { Locale, ProjectItem } from '../types/portfolio';
import { UI_TEXT } from '../i18n/translations';

interface ProjectSplitRowProps {
  project: ProjectItem;
  locale: Locale;
}

/**
 * Responsive Apple-style 2-column split row:
 * - Left (4 cols on xl): Project card with architecture highlights, stack, and links.
 * - Right (8 cols on xl): Full-aspect 1280x760 Mini-Electron window (zero cropping on PC & mobile).
 */
export function ProjectSplitRow({ project, locale }: ProjectSplitRowProps) {
  const t = UI_TEXT[locale];
  const [liveMounted, setLiveMounted] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <article className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 items-stretch">
      {/* LEFT: Project Details Card (4 cols on xl) */}
      <div className="xl:col-span-4 glass-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between hover:border-sky-400/40 transition-all duration-300">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className="font-mono text-[11px] sm:text-xs px-2.5 py-1 rounded-full border"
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

          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-1">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-sky-300 mb-3">{project.subtitle}</p>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{project.summary}</p>

          <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
            {t.highlightsLabel}
          </h4>
          <ul className="space-y-1.5 mb-4">
            {project.highlights.map((item) => (
              <li key={item} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                <span className="text-sky-400 mt-0.5">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] sm:text-[11px] px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[140px] flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {t.openLiveWeb}
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[140px] flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-xs transition"
              >
                <Github className="w-3.5 h-3.5" />
                {t.githubCode}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: Full-Size Mini-Electron Window or Architecture Telemetry (8 cols on xl) */}
      <div className="xl:col-span-8 glass-panel rounded-3xl overflow-hidden flex flex-col shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        {/* Mini-Electron Titlebar */}
        <div className="px-3 sm:px-4 py-2.5 bg-[#0D1322]/90 border-b border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 border border-white/10 min-w-0 max-w-[160px] sm:max-w-md overflow-hidden">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] text-slate-300 truncate">
              {project.liveUrl ?? `bscl://architecture/${project.id}`}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {liveMounted && (
              <>
                <button
                  type="button"
                  onClick={() => setViewportMode('desktop')}
                  className={`p-1.5 rounded-lg cursor-pointer transition hidden sm:inline-flex ${
                    viewportMode === 'desktop' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Vista Desktop"
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  className={`p-1.5 rounded-lg cursor-pointer transition hidden sm:inline-flex ${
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
                className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                  liveMounted
                    ? 'bg-rose-500/20 border border-rose-400/40 text-rose-200'
                    : 'bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30'
                }`}
              >
                {liveMounted ? <X className="w-3 h-3" /> : <MousePointerClick className="w-3 h-3" />}
                <span>{liveMounted ? t.closeLiveBtn : t.interactLiveBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Preview Body — exact 1280/760 ratio when showing screenshot so ZERO edges crop */}
        {project.liveUrl && project.embeddable ? (
          <div
            className={`relative w-full bg-[#04060D] flex items-center justify-center overflow-hidden group ${
              liveMounted ? 'h-[460px] sm:h-[560px]' : 'aspect-[1280/760]'
            }`}
          >
            {liveMounted ? (
              <iframe
                src={project.liveUrl}
                title={project.title}
                className={`h-full bg-white transition-all duration-300 ${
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
                    className="w-full h-full object-contain bg-[#04060D] transition-transform duration-700 group-hover:scale-[1.015]"
                    loading="lazy"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setLiveMounted(true)}
                  className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 glass-panel-active px-3.5 py-2 rounded-full text-[11px] sm:text-xs font-semibold text-sky-200 flex items-center gap-1.5 hover:scale-105 transition cursor-pointer"
                >
                  <MousePointerClick className="w-3.5 h-3.5 text-sky-400" />
                  {t.interactHintBtn}
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="flex-1 min-h-[280px] sm:min-h-[360px] p-5 sm:p-8 flex flex-col justify-between bg-[#050811]">
            <div className="flex items-center justify-between gap-2">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center border shrink-0"
                style={{
                  borderColor: `${project.accentColor}44`,
                  backgroundColor: `${project.accentColor}15`,
                }}
              >
                <Terminal className="w-5 h-5" style={{ color: project.accentColor }} />
              </div>
              <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sky-300">
                {project.metrics}
              </span>
            </div>

            <div className="my-5 rounded-2xl bg-black/50 border border-white/10 p-4 font-mono text-[11px] sm:text-xs text-slate-300 space-y-2 overflow-x-auto">
              <p className="text-sky-400">$ inspect --module {project.id}</p>
              <p className="text-emerald-400">{t.backendVerifiedStatus}</p>
              {project.highlights.map((h, i) => (
                <p key={h} className="text-slate-300">
                  [{i + 1}] {h}
                </p>
              ))}
            </div>

            <p className="text-[11px] font-mono text-slate-500">
              {t.backendNote}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
