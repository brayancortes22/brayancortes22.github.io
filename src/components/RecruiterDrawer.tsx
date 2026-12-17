import { useEffect } from 'react';
import { Award, Briefcase, Download, Github, Globe, Linkedin, Phone, X } from 'lucide-react';
import { getCvDocuments, getExperiences, getProfile, REFERENCES } from '../data/profile';
import { UI_TEXT } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { ContactForm } from './ContactForm';

interface RecruiterDrawerProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function RecruiterDrawer({ open, locale, onClose }: RecruiterDrawerProps) {
  const t = UI_TEXT[locale];
  const profile = getProfile(locale);
  const experiences = getExperiences(locale);
  const cvs = getCvDocuments(locale);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.drawerExecTitle}
    >
      <div
        className="glass-panel-active w-full max-w-xl h-full overflow-y-auto p-6 sm:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-start gap-3.5 min-w-0">
            <img
              src="/assets/brayan-studio-portrait.webp"
              alt={profile.fullName}
              className="w-14 h-14 rounded-2xl object-cover object-top border border-white/15 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-sky-400 uppercase tracking-widest mb-1">
                {t.drawerExecTitle} · {profile.location}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white truncate">
                {profile.fullName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{profile.role}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white cursor-pointer shrink-0"
            aria-label={t.closeLiveBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-3 text-xs text-slate-300 -mt-2">
          <a
            href={profile.portfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sky-300 hover:text-sky-200"
          >
            <Globe className="w-3.5 h-3.5" /> brayancortes22.github.io
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-sky-400"
          >
            <Github className="w-3.5 h-3.5" /> GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-sky-400"
          >
            <Linkedin className="w-3.5 h-3.5" /> LinkedIn
          </a>
          <span className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-sky-400" /> {profile.phone}
          </span>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">{profile.bio}</p>

        {/* Downloadable CVs (clean hairline rows, zero nested cards) */}
        <section className="pt-5 border-t border-white/10">
          <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3 flex items-center gap-2">
            <Download className="w-3.5 h-3.5" /> {t.drawerDownloadTitle}
          </h3>
          <div className="divide-y divide-white/10">
            {cvs.map((cv) => (
              <a
                key={cv.id}
                href={cv.fileUrl}
                download={cv.fileName}
                className="py-3 px-2 -mx-2 rounded-xl flex items-center justify-between hover:bg-white/[0.04] transition group"
              >
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-sky-300 transition">
                    {cv.title}
                  </p>
                  <p className="text-xs text-slate-400">{cv.subtitle}</p>
                </div>
                <Download className="w-4 h-4 text-sky-400 shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="pt-5 border-t border-white/10">
          <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3 flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" /> {t.drawerExpTitle}
          </h3>
          <div className="space-y-4 divide-y divide-white/10">
            {experiences.map((exp, idx) => (
              <div key={exp.company} className={idx > 0 ? 'pt-4' : ''}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-bold text-white">{exp.role}</p>
                  <span className="text-[11px] font-mono text-sky-300 shrink-0">{exp.period}</span>
                </div>
                <p className="text-xs text-slate-400 mb-1">{exp.company}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{exp.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & References */}
        <section className="pt-5 border-t border-white/10 grid sm:grid-cols-2 gap-5">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" /> {t.drawerCertsTitle}
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {profile.certifications.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
              {t.drawerRefsTitle}
            </h3>
            <div className="space-y-2 text-xs text-slate-300">
              {REFERENCES.map((r) => (
                <div key={r.name}>
                  <p className="font-semibold text-white">{r.name}</p>
                  <p className="text-slate-400">{r.company}</p>
                  <p className="font-mono text-sky-300">{r.phone}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactForm locale={locale} targetEmail={profile.email} />
      </div>
    </div>
  );
}
