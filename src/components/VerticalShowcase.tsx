import { useState } from 'react';
import { ArrowDown, Award, Briefcase, Check, Download, FileText, Share2, Sparkles } from 'lucide-react';

import { ProjectSplitRow } from './ProjectSplitRow';

import { getCvDocuments, getExperiences, getProfile } from '../data/profile';
import { UI_TEXT } from '../i18n/translations';
import type { Locale, ProjectItem } from '../types/portfolio';

interface VerticalShowcaseProps {
  projects: ProjectItem[];
  locale: Locale;
  onOpenRecruiter: () => void;
}

export function VerticalShowcase({ projects, locale, onOpenRecruiter }: VerticalShowcaseProps) {
  const t = UI_TEXT[locale];
  const profile = getProfile(locale);
  const experiences = getExperiences(locale);
  const cvDocuments = getCvDocuments(locale);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(profile.portfolioUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.open(profile.portfolioUrl, '_blank', 'noreferrer');
    }
  };

  return (
    <main className="relative z-10 w-full">
      {/* 1. HERO SECTION */}
      <section
        id="inicio"
        className="min-h-[82vh] flex flex-col items-center justify-center text-center px-4 sm:px-8 pt-24 pb-10 max-w-5xl mx-auto"
      >
        <div className="glass-panel inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-xs text-sky-300 tracking-wide">
            {t.heroBadge}
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.06] mb-5">
          {profile.fullName.split(' ').slice(0, 2).join(' ')}{' '}
          <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-300 bg-clip-text text-transparent">
            {profile.fullName.split(' ').slice(2).join(' ')}
          </span>
        </h1>

        <p className="text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
          {profile.bio}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#proyectos"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-sm hover:bg-sky-100 transition shadow-[0_0_30px_rgba(255,255,255,0.22)]"
          >
            <span>{t.exploreProjects}</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenRecruiter}
            className="flex items-center gap-2 px-6 py-3 rounded-full glass-panel hover:border-sky-400/50 text-white font-semibold text-sm transition cursor-pointer"
          >
            <FileText className="w-4 h-4 text-sky-400" />
            <span>{t.cvsAndContact}</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-2 px-5 py-3 rounded-full glass-panel hover:border-emerald-400/50 text-slate-200 font-semibold text-sm transition cursor-pointer"
            title="Copiar enlace oficial de tu portafolio para compartir"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-indigo-400" />}
            <span>{copied ? t.copiedLabel : t.shareLabel}</span>
          </button>
        </div>
      </section>

      {/* 2. SPLIT SHOWCASE: LEFT CARD + RIGHT LIVE APP (NO MODALS) */}
      <section id="proyectos" className="px-3 sm:px-6 lg:px-8 py-12 max-w-[1440px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
            {t.projectsEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            {t.projectsHeading}
          </h2>
          <p className="text-sm text-slate-300">
            {t.projectsSubheading}
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project) => (
            <ProjectSplitRow key={project.id} project={project} locale={locale} />
          ))}
        </div>
      </section>

      {/* 3. EXPERIENCE, CERTIFICATIONS & CVs */}
      <section id="experiencia" className="px-3 sm:px-6 lg:px-8 py-14 max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-5 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> {t.expHeading}
            </h2>
            <div className="space-y-5">
              {experiences.map((exp) => (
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
                <Award className="w-4 h-4" /> {t.certsHeading}
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {profile.certifications.map((cert) => (
                  <li key={cert}>• {cert}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-5 flex items-center gap-2">
                <Download className="w-4 h-4" /> {t.cvDownloadHeading}
              </h2>
              <div className="space-y-3">
                {cvDocuments.map((cv) => (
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
                <p className="text-xs font-mono text-slate-400">{profile.location}</p>
                <p className="text-sm font-semibold text-white">{profile.email}</p>
              </div>
              <button
                type="button"
                onClick={onOpenRecruiter}
                className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition cursor-pointer"
              >
                {t.sendMessageBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs font-mono text-slate-500">
        {t.footerText}
      </footer>
    </main>
  );
}
