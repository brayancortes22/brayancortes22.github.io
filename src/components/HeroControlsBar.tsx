import { HERO_FACETS } from '../data/heroFacets';
import type { HeroFacetId, Locale } from '../types/portfolio';

interface HeroControlsBarProps {
  locale: Locale;
  activeFacetId: HeroFacetId;
  onChangeFacet: (facetId: HeroFacetId) => void;
}

export function HeroControlsBar({
  locale,
  activeFacetId,
  onChangeFacet,
}: HeroControlsBarProps) {
  return (
    <div className="relative z-30 flex justify-center mb-3 sm:mb-4">
      <div
        role="group"
        aria-label={locale === 'es' ? 'Especialidad y paleta dinámica' : 'Specialty and dynamic palette'}
        className="specular-glass inline-flex flex-nowrap overflow-x-auto items-center gap-1 rounded-full p-1 max-w-full"
      >
        {HERO_FACETS.map((facet) => {
          const active = facet.id === activeFacetId;
          return (
            <button
              key={facet.id}
              type="button"
              onClick={() => onChangeFacet(facet.id)}
              className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white/15 text-white border border-white/25'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: facet.primaryColor }}
                aria-hidden="true"
              />
              <span>{locale === 'es' ? facet.labelEs : facet.labelEn}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
