import type { CSSProperties } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { Locale, ProjectItem } from '../types/portfolio';
import { ProjectStageFrame } from './ProjectStageFrame';

interface ProjectSplitRowProps {
  project: ProjectItem;
  locale: Locale;
}

/**
 * Curatorial split row inspired by HorizonX:
 * - Left: architecture highlights, stack pills, and ambient color bleed (.card-glow-mesh).
 * - Right: ProjectStageFrame curatorial media/telemetry viewport.
 */
export function ProjectSplitRow({ project, locale }: ProjectSplitRowProps) {
  const t = UI_TEXT[locale];
  const cardStyle = { '--card-accent': project.accentColor } as CSSProperties;

  return (
    <article
      style={cardStyle}
      className="cv-showcase grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 items-stretch"
    >
      <div className="xl:col-span-4 curatorial-card p-5 sm:p-6 flex flex-col justify-between">
        <div className="card-glow-mesh" aria-hidden="true" />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className="font-mono text-[11px] sm:text-xs px-2.5 py-1 rounded-full border"
              style={{
                color: project.accentColor,
                borderColor: `color-mix(in srgb, ${project.accentColor} 38%, transparent)`,
                backgroundColor: `color-mix(in srgb, ${project.accentColor} 12%, transparent)`,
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
                <span style={{ color: project.accentColor }} className="mt-0.5 shrink-0">
                  •
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] sm:text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-slate-200"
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
                className="flex-1 min-w-[140px] flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs transition"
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
                className="flex-1 min-w-[140px] flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-xs transition"
              >
                <Github className="w-3.5 h-3.5" />
                {t.githubCode}
              </a>
            )}
          </div>
        </div>
      </div>

      <ProjectStageFrame project={project} locale={locale} />
    </article>
  );
}
