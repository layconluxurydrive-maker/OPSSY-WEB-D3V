import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { CAPABILITIES, DELIVERY_STEPS } from '../data/portfolioData';

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.14em] text-[#00D2FF]">
              02 / CAPABILITIES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FB] mt-2 [text-wrap:balance]">
              Engineering depth paired with bespoke visual direction.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Every engagement covers both system architecture and brand execution—so
            products launch cohesive, fast, and ready for real customers.
          </p>
        </motion.div>

        {/* 3 Interactive Editorial Columns */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, idx) => {
            const isExpanded = activeId === cap.id;
            return (
              <motion.div
                key={cap.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl border transition-colors duration-250 p-6 sm:p-7 flex flex-col justify-between ${
                  isExpanded
                    ? 'border-[#00D2FF]/45 bg-[#101726]'
                    : 'border-white/[0.08] bg-[#101726]/70 hover:border-white/20 hover:bg-[#101726]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-xs text-[#00D2FF]">
                      {cap.index}
                    </span>
                    <span className="font-mono-tech text-xs text-[#94A3B8]">
                      {cap.turnaround}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-[#F4F7FB] mt-4">
                    {cap.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#94A3B8]">
                    {cap.summary}
                  </p>
                </div>

                {/* Expandable Deliverable Details */}
                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveId((prev) => (prev === cap.id ? '' : cap.id))
                    }
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between text-xs font-mono-tech uppercase tracking-[0.12em] text-[#F4F7FB]/90 hover:text-[#00D2FF] transition-colors cursor-pointer py-1"
                  >
                    <span>
                      {isExpanded ? 'Hide Deliverables' : 'Inspect Deliverables'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#00D2FF] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-4 space-y-2.5"
                      >
                        {cap.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F4F7FB]/85"
                          >
                            <Check className="h-3.5 w-3.5 text-[#00D2FF] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                        <p className="pt-2 font-mono-tech text-[11px] text-[#94A3B8]">
                          Best for: {cap.idealFor}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compact 3-Step Delivery Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-2xl border border-white/[0.08] bg-[#0B111E] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {DELIVERY_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className={`flex flex-col justify-between ${
                  idx < DELIVERY_STEPS.length - 1
                    ? 'pb-6 md:pb-0 border-b md:border-b-0 md:border-r border-white/[0.08] md:pr-8'
                    : ''
                }`}
              >
                <div>
                  <p className="font-mono-tech text-xs text-[#00D2FF]">
                    {item.step}.
                  </p>
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#F4F7FB] mt-1.5">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
