import { ArrowDown, Award, Briefcase, Download, FileText, Sparkles } from 'lucide-react';
import { CV_DOCUMENTS, EXPERIENCES, PROFILE } from '../data/profile';
import type { ProjectItem } from '../types/portfolio';
import { ElectronPreviewWindow } from './ElectronPreviewWindow';

interface VerticalShowcaseProps {
  projects: ProjectItem[];
  onInspectProject: (project: ProjectItem) => void;
  onOpenRecruiter: () => void;
}

export function VerticalShowcase({
  projects,
  onInspectProject,
  onOpenRecruiter,
}: VerticalShowcaseProps) {
  const liveProjects = projects.filter((p) => p.liveUrl && p.embeddable);
  const loopProjects = [...projects, ...projects];

  return (
    <main className="relative z-10 w-full">
      {/* 1. HERO SECTION (Apple-style Centerpiece) */}
      <section
        id="inicio"
        className="min-h-[88vh] flex flex-col items-center justify-center text-center px-4 sm:px-8 pt-24 pb-12 max-w-5xl mx-auto"
      >
        <div className="glass-panel inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-xs text-sky-300 tracking-wide">
            Galactic Problem Solver · NASA Space Apps 2026
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.06] mb-5">
          {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}{' '}
          <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-300 bg-clip-text text-transparent">
            {PROFILE.fullName.split(' ').slice(2).join(' ')}
          </span>
        </h1>

        <p className="text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
          {PROFILE.bio}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#proyectos-en-vivo"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-sm hover:bg-sky-100 transition shadow-[0_0_30px_rgba(255,255,255,0.22)]"
          >
            <span>Explorar Apps en Vivo</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenRecruiter}
            className="flex items-center gap-2 px-6 py-3 rounded-full glass-panel hover:border-sky-400/50 text-white font-semibold text-sm transition cursor-pointer"
          >
            <FileText className="w-4 h-4 text-sky-400" />
            <span>Hojas de Vida (PDF) & Contacto</span>
          </button>
        </div>
      </section>

      {/* 2. LIVE WIDESCREEN MINI-ELECTRON SHOWCASE (Vertical Scroll) */}
      <section id="proyectos-en-vivo" className="px-4 sm:px-8 py-12 max-w-6xl mx-auto space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
            Aplicaciones Desplegadas en Producción
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Interactúa en Tiempo Real
          </h2>
          <p className="text-sm text-slate-300">
            Desplázate hacia abajo para ver cada plataforma completa sin recortes. Haz clic en{' '}
            <strong className="text-sky-300">Interactuar</strong> para navegar dentro de la aplicación.
          </p>
        </div>

        <div className="space-y-14">
          {liveProjects.map((project) => (
            <ElectronPreviewWindow
              key={project.id}
              project={project}
              onInspect={onInspectProject}
            />
          ))}
        </div>
      </section>

      {/* 3. INFINITE LOOP MARQUEE OF ALL 8 PROJECTS */}
      <section id="loop-infinito" className="py-16 overflow-hidden">
        <div className="px-4 sm:px-8 max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400 mb-2">
              Ecosistema Completo · Loop Infinito
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Todos los Proyectos & Arquitectura
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-400">
            Pasa el mouse para pausar · Clic en cualquier tarjeta para detalles
          </p>
        </div>

        <div className="relative w-full overflow-hidden py-4">
          <div className="animate-marquee gap-5 px-4">
            {loopProjects.map((project, index) => (
              <button
                key={`${project.id}-${index}`}
                type="button"
                onClick={() => onInspectProject(project)}
                className="w-[330px] sm:w-[370px] shrink-0 glass-panel rounded-3xl p-6 text-left hover:border-sky-400/60 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs" style={{ color: project.accentColor }}>
                      {project.indexLabel} · {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{project.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-xs text-sky-300 mb-3">{project.subtitle}</p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE, CERTIFICATIONS & CVs */}
      <section id="experiencia" className="px-4 sm:px-8 py-14 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-5 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Experiencia Comprobable (1 Año)
            </h2>
            <div className="space-y-5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.company} className="border-l-2 border-sky-400/40 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{exp.role}</h3>
                    <span className="font-mono text-xs text-sky-300">{exp.period}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-400 mb-1.5">{exp.company}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{exp.summary}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-white/10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4" /> Titulación & Reconocimientos
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {PROFILE.certifications.map((cert) => (
                  <li key={cert}>• {cert}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-5 flex items-center gap-2">
                <Download className="w-4 h-4" /> Descarga Directa de Hojas de Vida (PDF)
              </h2>
              <div className="space-y-3">
                {CV_DOCUMENTS.map((cv) => (
                  <a
                    key={cv.id}
                    href={cv.fileUrl}
                    download={cv.fileName}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/40 transition group"
                  >
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-sky-300 transition">
                        {cv.title}
                      </p>
                      <p className="text-xs text-slate-400">{cv.subtitle}</p>
                    </div>
                    <Download className="w-4 h-4 text-sky-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-slate-400">{PROFILE.location}</p>
                <p className="text-sm font-semibold text-white">{PROFILE.email}</p>
              </div>
              <button
                type="button"
                onClick={onOpenRecruiter}
                className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition cursor-pointer"
              >
                Enviar Mensaje / Referencias
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs font-mono text-slate-500">
        © 2026 Brayan Stid Cortés Lombana (bscl) · Three.js 3D Vortex + React 19
      </footer>
    </main>
  );
}
