import { useState } from 'react';
import { ExternalLink, Monitor, MousePointerClick, Smartphone, X } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { Locale, ProjectItem } from '../types/portfolio';
import { ArchitectureBlueprint } from './ArchitectureBlueprint';

interface ProjectStageFrameProps {
  project: ProjectItem;
  locale: Locale;
}

export function ProjectStageFrame({ project, locale }: ProjectStageFrameProps) {
  const t = UI_TEXT[locale];
  const [liveMounted, setLiveMounted] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  const previewAlt =
    locale === 'en' ? `Preview of ${project.title}` : `Vista previa de ${project.title}`;

  return (
    <div className="xl:col-span-8 curatorial-card flex flex-col">
      <div className="card-glow-mesh" aria-hidden="true" />

      {/* Clean Curatorial Header Bar */}
      <div className="relative z-10 px-4 sm:px-5 py-3 border-b border-white/10 flex items-center justify-between gap-2 bg-black/25">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: project.accentColor }}
          />
          <span className="font-mono text-[11px] text-slate-300 truncate">
            {project.liveUrl ?? `architecture://${project.id}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {project.liveUrl && (
            <span className="hidden md:inline-flex font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-slate-300">
              {project.metrics}
            </span>
          )}

          {liveMounted && (
            <>
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`p-1.5 rounded-full cursor-pointer transition hidden sm:inline-flex ${
                  viewportMode === 'desktop'
                    ? 'bg-sky-500/20 text-sky-300'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Desktop preview"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`p-1.5 rounded-full cursor-pointer transition hidden sm:inline-flex ${
                  viewportMode === 'mobile'
                    ? 'bg-sky-500/20 text-sky-300'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Mobile preview"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {project.liveUrl && project.embeddable && (
            <button
              type="button"
              onClick={() => setLiveMounted((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                liveMounted
                  ? 'bg-rose-500/20 border border-rose-400/40 text-rose-200'
                  : 'bg-white/10 border border-white/15 text-white hover:bg-white/20'
              }`}
            >
              {liveMounted ? <X className="w-3 h-3" /> : <MousePointerClick className="w-3 h-3" />}
              <span>{liveMounted ? t.closeLiveBtn : t.interactLiveBtn}</span>
            </button>
          )}
        </div>
      </div>

      {project.liveUrl && project.embeddable ? (
        <div
          className={`relative z-10 w-full bg-[#04060D] flex items-center justify-center overflow-hidden group ${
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
                  alt={previewAlt}
                  className="w-full h-full object-cover object-top bg-[#04060D] transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              )}
              <button
                type="button"
                onClick={() => setLiveMounted(true)}
                className="specular-glass absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold text-white flex items-center gap-1.5 hover:scale-105 transition cursor-pointer"
              >
                <MousePointerClick className="w-3.5 h-3.5 text-sky-400" />
                {t.interactHintBtn}
              </button>
            </>
          )}
        </div>
      ) : project.previewImage ? (
        <div className="relative z-10 aspect-[1280/760] w-full bg-[#04060D] overflow-hidden group">
          <img
            src={project.previewImage}
            alt={previewAlt}
            className="w-full h-full object-cover object-top bg-[#04060D] transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="specular-glass absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold text-white flex items-center gap-1.5 hover:scale-105 transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.openLiveWeb}</span>
            </a>
          )}
        </div>
      ) : (
        <div className="relative z-10 flex-1 min-h-[280px] sm:min-h-[340px]">
          <ArchitectureBlueprint project={project} tagLabel={t.architectureBlueprintTag} />
        </div>
      )}
    </div>
  );
}
