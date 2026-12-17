import { Award, Briefcase, Download, Mail, MapPin } from 'lucide-react';
import { getCvDocuments, getExperiences, getProfile } from '../data/profile';
import { UI_TEXT } from '../i18n/translations';
import type { Locale } from '../types/portfolio';

interface ExperienceAndCvSectionProps {
  locale: Locale;
  onOpenRecruiter: () => void;
}

export function ExperienceAndCvSection({
  locale,
  onOpenRecruiter,
}: ExperienceAndCvSectionProps) {
  const t = UI_TEXT[locale];
  const profile = getProfile(locale);
  const experiences = getExperiences(locale);
  const cvDocuments = getCvDocuments(locale);

  return (
    <section
      id="experiencia"
      className="scroll-mt-24 px-3 sm:px-6 lg:px-8 py-14 max-w-[1440px] mx-auto"
    >
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Editorial Experience Timeline & Degrees (6 cols) */}
        <div className="lg:col-span-6 curatorial-card p-6 sm:p-8 flex flex-col justify-between">
          <div className="card-glow-mesh" aria-hidden="true" />

          <div className="relative z-10">
            <h2 className="text-xs font-mono text-slate-300 mb-6 flex items-center gap-2">
              <Briefcase className="w-4 h-4" style={{ color: 'var(--stage-primary)' }} />
              <span>{t.expHeading}</span>
            </h2>

            <div className="space-y-6 divide-y divide-white/10">
              {experiences.map((exp, idx) => (
                <div key={exp.company} className={idx > 0 ? 'pt-6' : ''}>
                  <div className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-2 mb-1.5">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span
                        className="font-mono text-xs font-semibold shrink-0"
                        style={{ color: 'var(--stage-primary)' }}
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {exp.role}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-slate-200 shrink-0 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-400 mb-2 pl-6">{exp.company}</p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-6 border-t border-white/10">
            <h3 className="text-xs font-mono text-slate-300 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4" style={{ color: 'var(--stage-primary)' }} />
              <span>{t.certsHeading}</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {profile.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <span style={{ color: 'var(--stage-primary)' }}>•</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Executive Profile & Resume Vault with Studio Portrait (6 cols) */}
        <div className="lg:col-span-6 curatorial-card p-6 sm:p-8 flex flex-col justify-between">
          <div className="card-glow-mesh" aria-hidden="true" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-white/10">
              <img
                src="/assets/brayan-studio-portrait.webp"
                alt={profile.fullName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border border-white/15 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] text-slate-400">{t.cvSectionEyebrow}</p>
                <h2 className="text-lg sm:text-xl font-extrabold text-white truncate">
                  {profile.fullName}
                </h2>
                <p className="text-xs text-emerald-300 font-medium mt-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>{t.cvReadyBadge}</span>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-mono text-slate-300 mb-3 flex items-center gap-2">
                <Download className="w-4 h-4" style={{ color: 'var(--stage-primary)' }} />
                <span>{t.cvDownloadHeading}</span>
              </h3>

              <div className="divide-y divide-white/10">
                {cvDocuments.map((cv) => (
                  <a
                    key={cv.id}
                    href={cv.fileUrl}
                    download={cv.fileName}
                    className="py-3.5 px-2 -mx-2 rounded-xl flex items-center justify-between gap-3 hover:bg-white/[0.04] transition group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white group-hover:text-sky-300 transition">
                        {cv.title}
                      </p>
                      <p className="text-xs text-slate-400 truncate">{cv.subtitle}</p>
                    </div>
                    <span className="p-2 rounded-full bg-white/[0.06] border border-white/10 text-sky-300 group-hover:bg-white group-hover:text-slate-950 transition shrink-0">
                      <Download className="w-4 h-4" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--stage-primary)' }} />
                <span>{profile.location}</span>
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="text-xs sm:text-sm font-semibold text-white hover:text-sky-300 transition flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.email}</span>
              </a>
            </div>
            <button
              type="button"
              onClick={onOpenRecruiter}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs transition cursor-pointer"
            >
              {t.sendMessageBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
