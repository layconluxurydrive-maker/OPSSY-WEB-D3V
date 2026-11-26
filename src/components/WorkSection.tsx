import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import {
  LayconPreview,
  SunkenRuinsPreview,
  BrandSystemsPreview,
} from './ProjectPreviews';
import { MagneticButton } from './MagneticButton';
import { CaseStudyModal } from './CaseStudyModal';

export function WorkSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activeCaseStudy, setActiveCaseStudy] =
    useState<PortfolioProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const featuredProject = filteredProjects.find((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  const renderPreview = (project: PortfolioProject) => {
    switch (project.previewType) {
      case 'laycon':
        return <LayconPreview interactive />;
      case 'sunken-ruins':
        return <SunkenRuinsPreview />;
      case 'brand-systems':
        return <BrandSystemsPreview />;
    }
  };

  return (
    <section
      id="work"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.14em] text-[#00D2FF]">
              01 / SELECTED WORK
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FB] mt-2 [text-wrap:balance]">
              Production platforms &amp; interactive craft.
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#101726] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    active
                      ? 'bg-[#090D16] text-[#00D2FF] border border-white/10'
                      : 'text-[#94A3B8] hover:text-[#F4F7FB] border border-transparent'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Flagship Card (Large Horizontal Layout) */}
        {featuredProject && (
          <motion.article
            key={featuredProject.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="group mt-10 rounded-2xl border border-white/[0.08] bg-[#101726] overflow-hidden transition-colors duration-300 hover:border-[#00D2FF]/35"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Visual Frame */}
              <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[340px] border-b lg:border-b-0 lg:border-r border-white/[0.08] overflow-hidden">
                <div className="card-sheen h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                  {renderPreview(featuredProject)}
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tech text-xs text-[#00D2FF]">
                    {featuredProject.categoryLabel}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F7FB] mt-2.5">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-[1.68] text-[#94A3B8]">
                    {featuredProject.summary}
                  </p>

                  {/* Clean Unboxed Technical Stack Metadata */}
                  <div className="mt-6 pt-5 border-t border-white/[0.08]">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#94A3B8] mb-2">
                      Architecture &amp; Stack
                    </p>
                    <p className="font-mono-tech text-xs leading-relaxed text-[#F4F7FB]/90">
                      {featuredProject.stack.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {featuredProject.liveUrl && (
                    <MagneticButton
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                    >
                      <span>{featuredProject.liveLabel ?? 'View Live Build'}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </MagneticButton>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveCaseStudy(featuredProject)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#090D16] px-5 py-3 text-sm font-medium text-[#F4F7FB] hover:border-[#00D2FF]/50 hover:text-[#00D2FF] transition-colors duration-200 cursor-pointer min-h-[44px] whitespace-nowrap"
                  >
                    <FileText className="h-4 w-4 text-[#00D2FF]" />
                    <span>Case Study Details</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Modular Project Cards */}
        {secondaryProjects.length > 0 && (
          <div
            className={`mt-8 grid grid-cols-1 ${
              secondaryProjects.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1'
            } gap-8`}
          >
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 * idx,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl border border-white/[0.08] bg-[#101726] overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-[#00D2FF]/35"
              >
                {/* Visual Frame */}
                <div className="relative h-56 sm:h-64 border-b border-white/[0.08] overflow-hidden">
                  <div className="card-sheen h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    {renderPreview(project)}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-tech text-xs text-[#00D2FF]">
                      {project.categoryLabel}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F4F7FB] mt-2 [text-wrap:balance]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#94A3B8]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono-tech text-xs text-[#F4F7FB]/80">
                      {project.stack.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveCaseStudy(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D2FF] hover:text-[#F4F7FB] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Drawer / Modal */}
      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
