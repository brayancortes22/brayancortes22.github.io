import { UI_TEXT } from '../i18n/translations';
import type {
  Locale,
  ProjectCategory,
  ProjectCategoryFilter,
} from '../types/portfolio';

interface ProjectFilterBarProps {
  locale: Locale;
  activeFilter: ProjectCategoryFilter;
  counts: Record<ProjectCategoryFilter, number>;
  onChangeFilter: (filter: ProjectCategoryFilter) => void;
}

const CATEGORIES: ProjectCategory[] = [
  '3D & OLAP',
  'Full-Stack',
  'ERP & Enterprise',
  'AI & Architecture',
];

export function ProjectFilterBar({
  locale,
  activeFilter,
  counts,
  onChangeFilter,
}: ProjectFilterBarProps) {
  const t = UI_TEXT[locale];
  const filters: { id: ProjectCategoryFilter; label: string }[] = [
    { id: 'all', label: t.filterAll },
    ...CATEGORIES.map((c) => ({ id: c, label: c })),
  ];

  return (
    <div className="sticky top-16 sm:top-20 z-20 mb-8 flex justify-start">
      <div
        role="tablist"
        aria-label={locale === 'es' ? 'Filtrar proyectos por categoría' : 'Filter projects by category'}
        className="bg-[#05070C]/95 backdrop-blur-2xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.75)] rounded-2xl sm:rounded-full p-1.5 flex items-center gap-1 overflow-x-auto max-w-full"
      >
        {filters.map((item) => {
          const active = activeFilter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeFilter(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-slate-950 shadow-[0_0_18px_rgba(255,255,255,0.2)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                  active ? 'bg-slate-950/15 text-slate-900' : 'bg-white/10 text-slate-400'
                }`}
              >
                {counts[item.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
