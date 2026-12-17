import { ArrowDown, Check, FileText, Share2 } from 'lucide-react';
import { HERO_FACETS } from '../data/heroFacets';
import { usePointerParallax } from '../hooks/usePointerParallax';
import { UI_TEXT } from '../i18n/translations';
import type { HeroFacetId, Locale } from '../types/portfolio';
import { HeroControlsBar } from './HeroControlsBar';
import { HeroParticleVariant } from './HeroParticleVariant';

interface HeroZDepthStageProps {
  locale: Locale;
  activeFacetId: HeroFacetId;
  fullName: string;
  copied: boolean;
  onChangeFacet: (facetId: HeroFacetId) => void;
  onOpenRecruiter: () => void;
  onShare: () => void;
}

export function HeroZDepthStage({
  locale,
  activeFacetId,
  fullName,
  copied,
  onChangeFacet,
  onOpenRecruiter,
  onShare,
}: HeroZDepthStageProps) {
  const t = UI_TEXT[locale];
  const stageRef = usePointerParallax();
  const facet = HERO_FACETS.find((f) => f.id === activeFacetId) ?? HERO_FACETS[0];
  const roleTag = locale === 'es' ? facet.headlineTagEs : facet.headlineTagEn;
  const summary = locale === 'es' ? facet.summaryEs : facet.summaryEn;
  const metric = locale === 'es' ? facet.metricEs : facet.metricEn;

  const ctaButtons = (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
      <a
        href="#proyectos"
        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white text-slate-950 font-bold text-xs sm:text-sm hover:bg-slate-100 transition shadow-[0_0_28px_rgba(255,255,255,0.22)]"
      >
        <span>{t.exploreProjects}</span>
        <ArrowDown className="w-4 h-4" />
      </a>
      <button
        type="button"
        onClick={onOpenRecruiter}
        className="specular-glass inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full text-white font-semibold text-xs sm:text-sm hover:border-white/30 transition cursor-pointer"
      >
        <FileText className="w-4 h-4" style={{ color: 'var(--stage-primary)' }} />
        <span>{t.cvsAndContact}</span>
      </button>
      <button
        type="button"
        onClick={onShare}
        className="specular-glass inline-flex items-center gap-2 px-4 py-2.5 sm:py-3 rounded-full text-slate-200 font-semibold text-xs sm:text-sm hover:border-white/30 transition cursor-pointer"
        title="brayancortes22.github.io"
      >
        {copied ? (
          <Check className="w-4 h-4 text-emerald-400" />
        ) : (
          <Share2 className="w-4 h-4" style={{ color: 'var(--stage-secondary)' }} />
        )}
        <span>{copied ? t.copiedLabel : t.shareLabel}</span>
      </button>
    </div>
  );

  return (
    <section
      id="inicio"
      ref={stageRef}
      className="relative isolate min-h-[min(100svh,880px)] flex flex-col justify-between px-4 sm:px-8 pt-20 sm:pt-24 pb-8 max-w-[1440px] mx-auto"
    >
      <HeroControlsBar
        locale={locale}
        activeFacetId={activeFacetId}
        onChangeFacet={onChangeFacet}
      />

      <HeroParticleVariant
        fullName={fullName}
        roleTag={roleTag}
        summary={summary}
        metric={metric}
        portraitAlt={t.portraitAlt}
        ctaButtons={ctaButtons}
      />
    </section>
  );
}
