import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { User } from 'lucide-react';
import {
  FOUNDER_PORTRAIT_URL,
  STUDIO_LOGO_ARTWORK_URL,
} from '../data/portfolioData';

export function StudioSection() {
  const [portraitError, setPortraitError] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Index */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="font-mono-tech text-xs tracking-[0.14em] text-[#00D2FF]">
            03 / THE STUDIO
          </p>
        </motion.div>

        {/* Clean Split Founder Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-white/[0.08] bg-[#101726] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Founder Portrait with Crisp Slate/Cyan Accent Ring */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start gap-6">
              <div className="relative p-1.5 rounded-full bg-gradient-to-br from-[#00D2FF]/75 via-white/15 to-[#1A6DFF]/70 shadow-[0_18px_50px_-20px_rgba(0,210,255,0.45)]">
                <div className="h-44 w-44 sm:h-52 sm:w-52 rounded-full overflow-hidden bg-[#090D16] border border-white/10">
                  {!portraitError ? (
                    <img
                      src={FOUNDER_PORTRAIT_URL}
                      alt="Founder of OPSSY WEB D3V studio"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0B111E] text-[#94A3B8]">
                      <User className="h-12 w-12 text-[#00D2FF]" />
                    </div>
                  )}
                </div>
              </div>

              <div className="text-center lg:text-left">
                <p className="text-sm font-semibold text-[#F4F7FB]">
                  Founder &amp; Principal Engineer
                </p>
                <p className="font-mono-tech text-xs text-[#94A3B8] mt-1">
                  OPSSY WEB D3V · Lagos &amp; Worldwide
                </p>
              </div>
            </div>

            {/* Founder Note */}
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.18] tracking-tight text-[#F4F7FB] [text-wrap:balance]">
                Built by a developer who cares as much about the pixel as the
                database.
              </h2>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.72] text-[#94A3B8] max-w-2xl">
                OPSSY WEB D3V was founded on a straightforward observation: too
                many businesses have to hire one team to design their brand and
                another to wire up the software—losing cohesion, speed, and
                craft in the handoff. By combining hands-on full-stack
                engineering with bespoke graphic design under one studio roof,
                every platform ships with clean database architecture underneath
                and an unmistakable visual identity on top.
              </p>

              {/* Studio Discipline Strip + Official Brand Artwork */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-tech text-xs text-[#F4F7FB]/85">
                  <span>Full-Stack Systems</span>
                  <span aria-hidden="true" className="text-[#00D2FF]">
                    ·
                  </span>
                  <span>Brand Identity</span>
                  <span aria-hidden="true" className="text-[#00D2FF]">
                    ·
                  </span>
                  <span>Direct Founder Execution</span>
                </div>

                {!logoError && (
                  <div className="h-12 w-36 rounded-lg overflow-hidden border border-white/[0.08] bg-[#090D16] shrink-0">
                    <img
                      src={STUDIO_LOGO_ARTWORK_URL}
                      alt="OPSSY WEB D3V Digital Innovation insignia"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
