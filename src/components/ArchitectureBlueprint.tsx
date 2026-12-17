import { ArrowRight, Layers, ShieldCheck, Terminal } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ArchitectureBlueprintProps {
  project: ProjectItem;
  tagLabel: string;
  compact?: boolean;
}

export function ArchitectureBlueprint({
  project,
  tagLabel,
  compact = false,
}: ArchitectureBlueprintProps) {
  const stages = project.architectureFlow ?? [];

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between bg-[#060913] ${
        compact ? 'px-4 pt-12 pb-11' : 'p-5 sm:p-7'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {!compact && (
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-mono"
            style={{
              color: project.accentColor,
              borderColor: `color-mix(in srgb, ${project.accentColor} 38%, transparent)`,
              backgroundColor: `color-mix(in srgb, ${project.accentColor} 12%, transparent)`,
            }}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>{tagLabel}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{project.metrics}</span>
          </span>
        </div>
      )}

      {/* 3-Layer Visual Flow Nodes */}
      <div
        className={`relative z-10 grid gap-2.5 my-auto ${
          compact ? 'grid-cols-1 sm:grid-cols-3 py-1' : 'grid-cols-1 md:grid-cols-3 py-3'
        }`}
      >
        {stages.map((stage, idx) => (
          <div
            key={stage.layer}
            className="relative rounded-2xl bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between gap-1.5"
          >
            <div className="flex items-center justify-between gap-1">
              <span
                className="font-mono text-[10px] uppercase tracking-wider"
                style={{ color: project.accentColor }}
              >
                {stage.layer}
              </span>
              {idx < stages.length - 1 ? (
                <ArrowRight className="w-3 h-3 text-slate-500 hidden sm:block" />
              ) : (
                <Layers className="w-3 h-3 text-slate-500" />
              )}
            </div>
            <p className="text-xs font-bold text-white leading-snug">{stage.component}</p>
            <p className="text-[11px] text-slate-400 leading-snug">{stage.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
