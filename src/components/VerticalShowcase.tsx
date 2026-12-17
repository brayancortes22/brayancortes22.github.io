import { useMemo, useState } from 'react';
import { getProfile } from '../data/profile';
import { UI_TEXT } from '../i18n/translations';
import type {
  HeroFacetId,
  Locale,
  ProjectCategoryFilter,
  ProjectItem,
} from '../types/portfolio';
import { ExperienceAndCvSection } from './ExperienceAndCvSection';
import { HeroZDepthStage } from './HeroZDepthStage';
import { PortfolioFooter } from './PortfolioFooter';
import { ProjectFilterBar } from './ProjectFilterBar';
import { ProjectSplitRow } from './ProjectSplitRow';
import { TechStackMarquee } from './TechStackMarquee';

interface VerticalShowcaseProps {
  projects: ProjectItem[];
  locale: Locale;
  activeFacetId: HeroFacetId;
  onChangeFacet: (facetId: HeroFacetId) => void;
  onOpenRecruiter: () => void;
}

export function VerticalShowcase({
  projects,
  locale,
  activeFacetId,
  onChangeFacet,
  onOpenRecruiter,
}: VerticalShowcaseProps) {
  const t = UI_TEXT[locale];
  const profile = getProfile(locale);
  const [copied, setCopied] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectCategoryFilter>('all');

  const counts = useMemo<Record<ProjectCategoryFilter, number>>(() => {
    const map: Record<ProjectCategoryFilter, number> = {
      all: projects.length,
      '3D & OLAP': 0,
      'Full-Stack': 0,
      'ERP & Enterprise': 0,
      'AI & Architecture': 0,
    };
    for (const p of projects) {
      map[p.category] += 1;
    }
    return map;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(profile.portfolioUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.open(profile.portfolioUrl, '_blank', 'noreferrer');
    }
  };

  return (
    <main className="relative z-10 w-full">
      <HeroZDepthStage
        locale={locale}
        activeFacetId={activeFacetId}
        fullName={profile.fullName}
        copied={copied}
        onChangeFacet={onChangeFacet}
        onOpenRecruiter={onOpenRecruiter}
        onShare={handleShare}
      />

      <TechStackMarquee />

      {/* Split Editorial Curatorial Project Showcase */}
      <section
        id="proyectos"
        className="scroll-mt-24 @container px-3 sm:px-6 lg:px-8 py-14 max-w-[1440px] mx-auto"
      >
        <div className="max-w-2xl mb-8">
          <p className="font-mono text-xs text-slate-400 mb-2">{t.projectsEyebrow}</p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
            {t.projectsHeading}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.projectsSubheading}
          </p>
        </div>

        <ProjectFilterBar
          locale={locale}
          activeFilter={activeFilter}
          counts={counts}
          onChangeFilter={setActiveFilter}
        />

        <div className="space-y-10">
          {filteredProjects.map((project) => (
            <ProjectSplitRow key={project.id} project={project} locale={locale} />
          ))}
        </div>
      </section>

      <ExperienceAndCvSection locale={locale} onOpenRecruiter={onOpenRecruiter} />

      <PortfolioFooter locale={locale} />
    </main>
  );
}
