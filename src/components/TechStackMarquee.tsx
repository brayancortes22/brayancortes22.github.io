import { TECH_STACK_ITEMS } from '../data/techStack';

export function TechStackMarquee() {
  const repeated = [...TECH_STACK_ITEMS, ...TECH_STACK_ITEMS];

  return (
    <div
      aria-label="Core engineering stack"
      className="relative py-5 border-y border-white/10 bg-white/[0.015] overflow-hidden marquee-fade-mask"
    >
      <div className="animate-marquee gap-3 sm:gap-4 items-center">
        {repeated.map((tech, idx) => (
          <span
            key={`${tech}-${idx}`}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-xs text-slate-200 whitespace-nowrap"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: 'var(--stage-primary)' }}
              aria-hidden="true"
            />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
