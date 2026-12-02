import { Cpu, FileText, Pause, Play } from 'lucide-react';

interface HudNavbarProps {
  autoScroll: boolean;
  webglEnabled: boolean;
  onToggleAutoScroll: () => void;
  onToggleWebGL: () => void;
  onOpenRecruiter: () => void;
}

export function HudNavbar({
  autoScroll,
  webglEnabled,
  onToggleAutoScroll,
  onToggleWebGL,
  onOpenRecruiter,
}: HudNavbarProps) {
  return (
    <header className="fixed top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-30 flex items-center justify-between gap-2 pointer-events-none">
      <a
        href="#inicio"
        className="glass-panel pointer-events-auto rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center gap-2.5 hover:border-sky-400/40 transition shrink-0"
      >
        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_12px_#38BDF8]" />
        <p className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-sky-400">
          BSCL // PORTFOLIO
        </p>
      </a>

      <nav className="glass-panel pointer-events-auto rounded-full p-1 sm:p-1.5 flex items-center gap-1">
        <a
          href="#proyectos"
          className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-white/10 transition hidden md:inline-block"
        >
          Proyectos
        </a>
        <a
          href="#experiencia"
          className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-white/10 transition hidden md:inline-block"
        >
          Experiencia
        </a>

        <button
          type="button"
          onClick={onToggleWebGL}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs font-medium transition cursor-pointer ${
            !webglEnabled
              ? 'bg-amber-500/20 border border-amber-400/40 text-amber-200'
              : 'hover:bg-white/10 text-slate-200'
          }`}
          title="Desactivar o activar fondo 3D (Modo Ligero para PCs de bajos recursos)"
        >
          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden lg:inline">{webglEnabled ? '3D On' : 'Modo Ligero'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleAutoScroll}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs font-medium transition cursor-pointer ${
            autoScroll
              ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
              : 'hover:bg-white/10 text-slate-200'
          }`}
          title="Activar o pausar recorrido automático hacia abajo"
        >
          {autoScroll ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-sky-400" />}
          <span className="hidden sm:inline">{autoScroll ? 'Pausar' : 'Auto-Recorrido'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenRecruiter}
          className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30 transition cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Perfil & CVs</span>
        </button>
      </nav>
    </header>
  );
}
