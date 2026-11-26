import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070D]/80 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#101726] p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <p className="font-mono-tech text-xs text-[#00D2FF]">
                  {project.categoryLabel}
                </p>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F7FB] mt-2"
                >
                  {project.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[#94A3B8]">
                  <span>{project.caseStudy.timeline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.caseStudy.clientRegion}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#090D16] text-[#94A3B8] hover:text-[#F4F7FB] hover:border-[#00D2FF]/50 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Problem -> Architecture -> Outcome Flow */}
            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#94A3B8]">
                  01 · Problem
                </h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F4F7FB]/90">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#94A3B8]">
                  02 · Architecture
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.caseStudy.architecture.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#F4F7FB]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00D2FF] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#94A3B8]">
                  03 · Outcome
                </h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F4F7FB]/90">
                  {project.caseStudy.outcome}
                </p>
              </div>

              {/* Deliverables & Stack */}
              <div className="border-t border-white/[0.08] pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#94A3B8] mb-3">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {project.caseStudy.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-[#F4F7FB]/90"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#00D2FF] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#94A3B8] mb-3">
                    Technology Stack
                  </h4>
                  <p className="font-mono-tech text-xs leading-relaxed text-[#F4F7FB]/85">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              {project.liveUrl ? (
                <MagneticButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>{project.liveLabel ?? 'View Live Build'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              ) : (
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00D2FF] to-[#1A6DFF] px-5 py-2.5 text-sm font-semibold text-[#05080F] hover:brightness-110 transition-all"
                >
                  <span>Request Similar Build</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-[#94A3B8] hover:text-[#F4F7FB] transition-colors cursor-pointer px-3 py-2"
              >
                Close Window
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
