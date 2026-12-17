import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE_BASE } from '../data/profile';
import { UI_TEXT } from '../i18n/translations';
import type { Locale } from '../types/portfolio';

interface PortfolioFooterProps {
  locale: Locale;
}

export function PortfolioFooter({ locale }: PortfolioFooterProps) {
  const t = UI_TEXT[locale];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/30 mt-6">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-200">{t.footerTagline}</p>
          <p className="text-xs font-mono text-slate-400">{t.footerText}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PROFILE_BASE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="specular-glass inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs text-slate-200 hover:text-white transition"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 text-slate-400" />
          </a>
          <a
            href={PROFILE_BASE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="specular-glass inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs text-slate-200 hover:text-white transition"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 text-slate-400" />
          </a>
          <a
            href={`mailto:${PROFILE_BASE.email}`}
            className="specular-glass inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs text-slate-200 hover:text-white transition"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
