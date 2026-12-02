import { FileText, Pause, Play } from 'lucide-react';

interface HudNavbarProps {
  autoScroll: boolean;
  onToggleAutoScroll: () => void;
  onOpenRecruiter: () => void;
}

export function HudNavbar({
  autoScroll,
  onToggleAutoScroll,
  onOpenRecruiter,
}: HudNavbarProps) {
  return (
    <header className="fixed top-4 left-4 right-4 z-30 flex items-center justify-between gap-3 pointer-events-none">
      <a
        href="#inicio"
        className="glass-panel pointer-events-auto rounded-full px-5 py-2.5 flex items-center gap-3 hover:border-sky-400/40 transition"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_12px_#38BDF8]" />
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400">
            BSCL // PORTFOLIO
          </p>
        </div>
      </a>

      <nav className="glass-panel pointer-events-auto rounded-full p-1.5 flex items-center gap-1">
        <a
          href="#proyectos-en-vivo"
          className="px-3.5 py-2 rounded-full text-xs font-medium text-slate-200 hover:bg-white/10 transition hidden sm:inline-block"
        >
          Apps en Vivo
        </a>
        <a
          href="#loop-infinito"
          className="px-3.5 py-2 rounded-full text-xs font-medium text-slate-200 hover:bg-white/10 transition hidden md:inline-block"
        >
          Loop Infinito
        </a>
        <a
          href="#experiencia"
          className="px-3.5 py-2 rounded-full text-xs font-medium text-slate-200 hover:bg-white/10 transition hidden sm:inline-block"
        >
          Experiencia
        </a>

        <button
          type="button"
          onClick={onToggleAutoScroll}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
            autoScroll
              ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
              : 'hover:bg-white/10 text-slate-200'
          }`}
          title="Activar o pausar recorrido automático hacia abajo"
        >
          {autoScroll ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-sky-400" />}
          <span className="hidden sm:inline">{autoScroll ? 'Pausar Tour' : 'Auto-Recorrido'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenRecruiter}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30 transition cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Perfil & CVs</span>
        </button>
      </nav>
    </header>
  );
}
