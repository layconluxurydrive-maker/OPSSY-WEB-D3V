import { useRef, useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { STUDIO_HIGHLIGHTS } from '../data/portfolioData';
import {
  LayconPreview,
  SunkenRuinsPreview,
  BrandSystemsPreview,
} from './ProjectPreviews';

type ShowcaseKey = 'laycon' | 'sunken-ruins' | 'brand-systems';

const SHOWCASE_TABS: { key: ShowcaseKey; label: string; domain: string }[] = [
  { key: 'laycon', label: 'Booking Platform', domain: 'laycondrive.netlify.app' },
  { key: 'sunken-ruins', label: '3D & Offline PWA', domain: 'sunken-ruins.pwa' },
  { key: 'brand-systems', label: 'Brand Systems', domain: 'opssy-identity.svg' },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeShowcase, setActiveShowcase] = useState<ShowcaseKey>('laycon');
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [bloomPos, setBloomPos] = useState({ x: 72, y: 45 });

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const relY = ((e.clientY - rect.top) / rect.height) * 100;
    setBloomPos({ x: relX, y: relY });
  };

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-normY * 6).toFixed(2)),
      rotateY: Number((normX * 7).toFixed(2)),
    });
  };

  const handleCardMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const activeTabMeta =
    SHOWCASE_TABS.find((t) => t.key === activeShowcase) ?? SHOWCASE_TABS[0];

  const headlineLines = [
    'Digital Products &',
    'Brand Systems',
    'Built to Ship.',
  ];

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-white/[0.08]"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-studio-grid opacity-55"
      />

      {/* Ambient cursor-reactive radial light bloom behind hero focal card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at ${bloomPos.x}% ${bloomPos.y}%, rgba(0, 210, 255, 0.11), rgba(26, 109, 255, 0.05) 38%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 font-mono-tech text-xs text-[#94A3B8] mb-6"
            >
              <span
                aria-hidden="true"
                className="h-[1px] w-6 bg-gradient-to-r from-[#00D2FF] to-[#1A6DFF]"
              />
              <span>Available for Q4/Q1 Client Builds · Lagos &amp; Worldwide</span>
            </motion.p>

            <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#F4F7FB] [text-wrap:balance]">
              {headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${
                      index === 2
                        ? 'bg-gradient-to-r from-[#F4F7FB] via-[#00D2FF] to-[#1A6DFF] bg-clip-text text-transparent'
                        : ''
                    }`}
                    initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base sm:text-[17px] leading-[1.68] text-[#94A3B8]"
            >
              OPSSY WEB D3V partners with ambitious businesses and founders to
              design, engineer, and launch high-converting web platforms, custom
              apps, and visual identities.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#work" variant="primary">
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 text-[#00D2FF]" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Tactile Studio Showcase Preview with Parallax Tilt */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.72,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 flex items-stretch"
          >
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="w-full rounded-2xl border border-white/[0.08] bg-[#101726] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
            >
              {/* Device Frame Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B111E] px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00D2FF]/50" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#94A3B8] truncate">
                    {activeTabMeta.domain}
                  </span>
                </div>

                {/* Interactive Showcase Switcher */}
                <div
                  role="tablist"
                  aria-label="Studio Showcase Preview Switcher"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#090D16] p-1 border border-white/[0.06]"
                >
                  {SHOWCASE_TABS.map((tab) => {
                    const isSelected = activeShowcase === tab.key;
                    return (
                      <button
                        key={tab.key}
                        role="tab"
                        aria-selected={isSelected}
                        type="button"
                        onClick={() => setActiveShowcase(tab.key)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#101726] text-[#00D2FF] border border-white/10'
                            : 'text-[#94A3B8] hover:text-[#F4F7FB] border border-transparent'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preview Viewport */}
              <div className="relative flex-1 min-h-[290px] sm:min-h-[330px] group">
                {activeShowcase === 'laycon' && <LayconPreview interactive />}
                {activeShowcase === 'sunken-ruins' && <SunkenRuinsPreview />}
                {activeShowcase === 'brand-systems' && <BrandSystemsPreview />}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 3-Column Highlight Strip Below Split */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
        >
          {STUDIO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.value}
              className="flex items-baseline justify-between sm:justify-start sm:gap-4"
            >
              <span className="font-mono-tech text-xs text-[#00D2FF]">
                0{idx + 1}
              </span>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                  {item.label}
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#F4F7FB] mt-0.5">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
