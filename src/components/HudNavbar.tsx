import { useEffect, useState } from 'react';
import { Cpu, FileText, Globe, Pause, Play } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { Locale } from '../types/portfolio';

interface HudNavbarProps {
  locale: Locale;
  autoScroll: boolean;
  webglEnabled: boolean;
  onToggleLocale: () => void;
  onToggleAutoScroll: () => void;
  onToggleWebGL: () => void;
  onOpenRecruiter: () => void;
}

export function HudNavbar({
  locale,
  autoScroll,
  webglEnabled,
  onToggleLocale,
  onToggleAutoScroll,
  onToggleWebGL,
  onOpenRecruiter,
}: HudNavbarProps) {
  const t = UI_TEXT[locale];
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsStuck(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const surfaceClass = isStuck ? 'glass-panel-active' : 'glass-panel';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 px-3 sm:px-4 pt-3 sm:pt-4 pb-3 flex items-center justify-between gap-2 pointer-events-none transition-colors duration-300 ${
        isStuck ? 'bg-gradient-to-b from-[#05070C]/90 via-[#05070C]/55 to-transparent' : ''
      }`}
    >
      <a
        href="#inicio"
        className={`${surfaceClass} pointer-events-auto rounded-full px-3 sm:px-5 py-2 sm:py-2.5 flex items-center gap-2 hover:border-sky-400/40 transition shrink-0`}
      >
        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_12px_#38BDF8]" />
        <p className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-sky-400">
          BSCL<span className="hidden sm:inline"> // PORTFOLIO</span>
        </p>
      </a>

      <nav
        className={`${surfaceClass} pointer-events-auto rounded-full p-1 sm:p-1.5 flex items-center gap-1 min-w-0`}
      >
        <a
          href="#proyectos"
          className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-white/10 transition hidden md:inline-block"
        >
          {t.navProjects}
        </a>
        <a
          href="#experiencia"
          className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-white/10 transition hidden md:inline-block"
        >
          {t.navExperience}
        </a>

        <button
          type="button"
          onClick={onToggleLocale}
          aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a Español'}
          title={locale === 'es' ? 'Switch language to English (EN)' : 'Cambiar idioma a Español (ES)'}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs font-semibold hover:bg-white/10 border border-white/10 text-slate-200 transition cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-sky-400" />
          <span className={locale === 'es' ? 'text-sky-300' : 'text-slate-400'}>ES</span>
          <span className="text-slate-600">/</span>
          <span className={locale === 'en' ? 'text-sky-300' : 'text-slate-400'}>EN</span>
        </button>

        <button
          type="button"
          onClick={onToggleWebGL}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs font-medium transition cursor-pointer ${
            !webglEnabled
              ? 'bg-amber-500/20 border border-amber-400/40 text-amber-200'
              : 'hover:bg-white/10 text-slate-200'
          }`}
          title={
            locale === 'es'
              ? 'Desactivar o activar fondo 3D (Modo Ligero para PCs de bajos recursos)'
              : 'Toggle 3D background (Lite Mode for low-resource devices)'
          }
        >
          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden lg:inline">{webglEnabled ? t.mode3dOn : t.modeLight}</span>
        </button>

        <button
          type="button"
          onClick={onToggleAutoScroll}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs font-medium transition cursor-pointer ${
            autoScroll
              ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
              : 'hover:bg-white/10 text-slate-200'
          }`}
          title={
            locale === 'es'
              ? 'Activar o pausar recorrido automático hacia abajo'
              : 'Start or pause smooth vertical auto-tour'
          }
        >
          {autoScroll ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 text-sky-400" />
          )}
          <span className="hidden sm:inline">
            {autoScroll ? t.autoScrollPause : t.autoScrollPlay}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenRecruiter}
          className="flex items-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30 transition cursor-pointer shrink-0"
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.profileCvsBtn}</span>
          <span className="sm:hidden">CVs</span>
        </button>
      </nav>
    </header>
  );
}
