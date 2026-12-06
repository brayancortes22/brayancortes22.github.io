import { useState, type FormEvent } from 'react';
import { Award, Briefcase, Download, Github, Globe, Linkedin, Mail, Phone, Send, X } from 'lucide-react';


import { getCvDocuments, getExperiences, getProfile, REFERENCES } from '../data/profile';
import { UI_TEXT } from '../i18n/translations';
import type { Locale } from '../types/portfolio';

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
  const [honeypot, setHoneypot] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Anti-bot Honeypot check (Rule 8)
    if (honeypot.trim() !== '') return;

    const subject = encodeURIComponent(`Contacto Portafolio BSCL — ${name}`);
    const body = encodeURIComponent(`${message}\n\nResponder a: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="glass-panel-active w-full max-w-xl h-full overflow-y-auto p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-xs text-sky-400 uppercase tracking-widest mb-1">
              {t.drawerExecTitle} · {profile.location}
            </p>
            <h2 className="text-2xl font-extrabold text-white">{profile.fullName}</h2>
            <p className="text-sm text-slate-300 mt-1">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mt-3 text-xs text-slate-300">
              <a href={profile.portfolioUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sky-300 hover:text-sky-200">
                <Globe className="w-3.5 h-3.5" /> brayancortes22.github.io
              </a>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-sky-400">
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-sky-400">
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-sky-400" /> {profile.phone}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
            aria-label="Cerrar panel de perfil"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">{profile.bio}</p>

        {/* Downloadable CVs */}
        <section>
          <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3 flex items-center gap-2">
            <Download className="w-3.5 h-3.5" /> {t.drawerDownloadTitle}
          </h3>
          <div className="grid gap-2.5">
            {cvs.map((cv) => (
              <a
                key={cv.id}
                href={cv.fileUrl}
                download={cv.fileName}
                className="glass-panel rounded-2xl p-3.5 flex items-center justify-between hover:border-sky-400/50 transition group"
              >
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-sky-300 transition">{cv.title}</p>
                  <p className="text-xs text-slate-400">{cv.subtitle}</p>
                </div>
                <Download className="w-4 h-4 text-sky-400 shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3 flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" /> {t.drawerExpTitle}
          </h3>
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.company} className="glass-panel rounded-2xl p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-bold text-white">{exp.role}</p>
                  <span className="text-[11px] font-mono text-sky-300 shrink-0">{exp.period}</span>
                </div>
                <p className="text-xs text-slate-400 mb-1.5">{exp.company}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{exp.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & References */}
        <section className="grid sm:grid-cols-2 gap-3">
          <div className="glass-panel rounded-2xl p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" /> {t.drawerCertsTitle}
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {profile.certifications.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">{t.drawerRefsTitle}</h3>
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

        {/* Contact Form with Honeypot */}
        <section className="glass-panel rounded-2xl p-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3 flex items-center gap-2">
            <Mail className="w-3.5 h-3.5" /> {t.drawerContactTitle}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Invisible Anti-Bot Honeypot */}
            <input
              type="text"
              name="website_url"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
              aria-hidden="true"
            />
            <div className="grid sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                placeholder={t.placeholderName}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <input
                type="email"
                required
                placeholder={t.placeholderEmail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder={t.placeholderMessage}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {sent ? t.sendingFormBtn : t.sendFormBtn}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
