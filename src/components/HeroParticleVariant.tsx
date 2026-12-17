import type { ReactNode } from 'react';

interface HeroParticleVariantProps {
  fullName: string;
  roleTag: string;
  summary: string;
  metric: string;
  portraitAlt: string;
  ctaButtons: ReactNode;
}

export function HeroParticleVariant({
  fullName,
  roleTag,
  summary,
  metric,
  portraitAlt,
  ctaButtons,
}: HeroParticleVariantProps) {
  return (
    <div className="relative flex-1 flex flex-col justify-end min-h-0 sm:min-h-[580px]">
      {/* Z-10: Giant editorial type behind shoulders (inverse pointer depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-3 sm:top-8 z-10 flex flex-col items-center text-center overflow-hidden"
        style={{
          transform:
            'translate3d(calc(var(--px, 0) * -18px), calc(var(--py, 0) * -10px), 0)',
        }}
      >
        <span className="font-editorial font-extrabold uppercase tracking-[-0.045em] leading-[0.84] text-[clamp(3.4rem,13vw,10rem)] text-white/[0.14]">
          BRAYAN
        </span>
        <span
          className="font-editorial font-extrabold uppercase tracking-[-0.045em] leading-[0.84] text-[clamp(2.8rem,10.5vw,7.8rem)]"
          style={{
            color: 'color-mix(in oklab, var(--stage-primary) 28%, transparent)',
          }}
        >
          CORTÉS
        </span>
      </div>

      {/* Z-20: Nano Banana RGBA cutout layered in front of type */}
      <div
        className="pointer-events-none relative z-20 mx-auto w-[195px] sm:w-[290px] lg:w-[335px] aspect-[3/4] -mb-9 sm:-mb-16"
        style={{
          transform:
            'perspective(1200px) rotateY(calc(var(--px, 0) * 4deg)) rotateX(calc(var(--py, 0) * -3deg)) translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 8px), 24px)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-8 rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(circle, var(--stage-primary) 0%, var(--stage-secondary) 55%, transparent 75%)',
          }}
        />
        <img
          src="/assets/brayan-cutout.webp"
          alt={portraitAlt}
          fetchPriority="high"
          className="relative w-full h-full object-contain portrait-bottom-fade drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Z-30: Foreground Specular Glass Identity Dock */}
      <div className="relative z-30 specular-glass rounded-[28px] p-5 sm:p-6 grid lg:grid-cols-12 gap-5 items-end">
        <div className="lg:col-span-6 space-y-2.5 min-w-0">
          <p className="font-mono text-[11px] sm:text-xs text-slate-300 flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--stage-primary)' }}
            />
            <span>{roleTag}</span>
          </p>
          <h1 className="text-2xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-white leading-[1.06]">
            {fullName}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {summary}
          </p>
        </div>
        <div className="lg:col-span-6 flex flex-col lg:items-end justify-between gap-3">
          <span className="font-mono text-[11px] text-slate-200 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
            {metric}
          </span>
          {ctaButtons}
        </div>
      </div>
    </div>
  );
}
