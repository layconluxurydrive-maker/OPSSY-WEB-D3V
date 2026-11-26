import { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Smartphone, Compass, Layers } from 'lucide-react';
import { STUDIO_LOGO_ARTWORK_URL } from '../data/portfolioData';

interface PreviewProps {
  interactive?: boolean;
}

export function LayconPreview({ interactive = true }: PreviewProps) {
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');

  const tiers = [
    {
      vehicle: 'Mercedes-Benz S-Class',
      route: 'Murtala Muhammed Intl → Ikoyi',
      ngn: '₦285,000',
      usd: '$180',
    },
    {
      vehicle: 'Range Rover Autobiography',
      route: 'Full-Day Lagos Executive Charter',
      ngn: '₦540,000',
      usd: '$340',
    },
  ];

  return (
    <div className="relative h-full w-full bg-[#0B111E] p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden">
      {/* Subtle architectural top gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#1A6DFF]/15 blur-3xl"
      />

      {/* Top browser/console bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
        <div className="min-w-0">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#00D2FF] truncate">
            Laycon Luxury-Drive
          </p>
          <p className="text-xs text-[#94A3B8] truncate">
            Lagos Transit · Airport Transfers · Dispatch
          </p>
        </div>

        {interactive ? (
          <div
            role="group"
            aria-label="Preview currency toggle"
            className="inline-flex items-center rounded-md border border-white/10 bg-[#090D16] p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrency('NGN');
              }}
              className={`px-2.5 py-1 text-[11px] font-mono-tech rounded transition-colors cursor-pointer ${
                currency === 'NGN'
                  ? 'bg-[#00D2FF] text-[#05080F] font-medium'
                  : 'text-[#94A3B8] hover:text-[#F4F7FB]'
              }`}
            >
              NGN
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrency('USD');
              }}
              className={`px-2.5 py-1 text-[11px] font-mono-tech rounded transition-colors cursor-pointer ${
                currency === 'USD'
                  ? 'bg-[#00D2FF] text-[#05080F] font-medium'
                  : 'text-[#94A3B8] hover:text-[#F4F7FB]'
              }`}
            >
              USD
            </button>
          </div>
        ) : (
          <span className="font-mono-tech text-[11px] text-[#94A3B8]">
            NGN / USD
          </span>
        )}
      </div>

      {/* Fleet reservation rows */}
      <div className="relative z-10 my-4 space-y-2.5">
        {tiers.map((tier, idx) => (
          <div
            key={tier.vehicle}
            className={`flex items-center justify-between gap-3 rounded-lg px-3.5 py-3 border transition-colors ${
              idx === 0
                ? 'bg-[#101726] border-[#00D2FF]/30'
                : 'bg-[#090D16]/70 border-white/[0.06]'
            }`}
          >
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-[#F4F7FB] truncate">
                {tier.vehicle}
              </p>
              <p className="text-[11px] text-[#94A3B8] truncate mt-0.5">
                {tier.route}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono-tech text-xs sm:text-sm font-medium text-[#F4F7FB]">
                {currency === 'NGN' ? tier.ngn : tier.usd}
              </p>
              <p className="font-mono-tech text-[10px] text-[#00D2FF]">
                Chauffeur Included
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer dispatch trace */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3 text-[11px] text-[#94A3B8]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <ShieldCheck className="h-3.5 w-3.5 text-[#00D2FF] shrink-0" />
          <span className="truncate">Protected Fleet &amp; WhatsApp Dispatch</span>
        </span>
        <span className="font-mono-tech text-[#F4F7FB]/80 shrink-0 inline-flex items-center gap-1">
          Booking #LC-408
          <ArrowUpRight className="h-3 w-3 text-[#00D2FF]" />
        </span>
      </div>
    </div>
  );
}

export function SunkenRuinsPreview() {
  return (
    <div className="relative h-full w-full bg-[#080E1A] p-5 flex flex-col justify-between overflow-hidden select-none">
      {/* Perspective WebGL corridor geometry */}
      <svg
        viewBox="0 0 400 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full object-cover opacity-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ruinsSky" x1="200" y1="0" x2="200" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#091326" />
            <stop offset="60%" stopColor="#0D1D38" />
            <stop offset="100%" stopColor="#070B13" />
          </linearGradient>
          <linearGradient id="laneGlow" x1="200" y1="90" x2="200" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#1A6DFF" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#ruinsSky)" />
        {/* Horizon temple portal */}
        <path d="M165 92L200 58L235 92V118H165V92Z" stroke="#00D2FF" strokeOpacity="0.35" strokeWidth="1.2" fill="#0B1930" />
        <circle cx="200" cy="88" r="10" fill="#00D2FF" fillOpacity="0.22" />
        <circle cx="200" cy="88" r="4" fill="#00D2FF" />
        {/* Perspective runner lanes */}
        <path d="M172 118L44 240" stroke="url(#laneGlow)" strokeWidth="1.5" />
        <path d="M190 118L148 240" stroke="url(#laneGlow)" strokeWidth="1" strokeDasharray="5 5" />
        <path d="M210 118L252 240" stroke="url(#laneGlow)" strokeWidth="1" strokeDasharray="5 5" />
        <path d="M228 118L356 240" stroke="url(#laneGlow)" strokeWidth="1.5" />
        {/* Depth stone crossbars */}
        <line x1="152" y1="138" x2="248" y2="138" stroke="#1A6DFF" strokeOpacity="0.32" />
        <line x1="126" y1="164" x2="274" y2="164" stroke="#1A6DFF" strokeOpacity="0.38" />
        <line x1="90" y1="198" x2="310" y2="198" stroke="#00D2FF" strokeOpacity="0.35" />
        {/* Procedural stone pillars */}
        <rect x="64" y="42" width="22" height="128" rx="2" fill="#101A2E" stroke="white" strokeOpacity="0.08" />
        <rect x="314" y="42" width="22" height="128" rx="2" fill="#101A2E" stroke="white" strokeOpacity="0.08" />
        <rect x="112" y="70" width="14" height="72" rx="1.5" fill="#101A2E" stroke="white" strokeOpacity="0.07" />
        <rect x="274" y="70" width="14" height="72" rx="1.5" fill="#101A2E" stroke="white" strokeOpacity="0.07" />
        {/* Collectible artifact diamond */}
        <path d="M200 148L212 162L200 176L188 162L200 148Z" fill="#00D2FF" fillOpacity="0.85" />
      </svg>

      {/* Top HUD */}
      <div className="relative z-10 flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#00D2FF]">
          <Compass className="h-3.5 w-3.5" />
          WebGL 3D Scene
        </span>
        <span className="font-mono-tech text-[#F4F7FB]/80">
          60 FPS · Offline PWA
        </span>
      </div>

      {/* Bottom HUD */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-16">
        <div>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">
            Procedural Obstacles
          </p>
          <p className="text-sm font-semibold text-[#F4F7FB] mt-0.5">
            3-Lane Swipe &amp; Relic Engine
          </p>
        </div>
        <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#00D2FF]">
          <Smartphone className="h-3.5 w-3.5" />
          Installable
        </span>
      </div>
    </div>
  );
}

export function BrandSystemsPreview() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-full w-full bg-[#090E19] flex flex-col justify-between overflow-hidden select-none">
      {/* Main brand artwork display */}
      <div className="relative flex-1 overflow-hidden">
        {!imgError ? (
          <img
            src={STUDIO_LOGO_ARTWORK_URL}
            alt="OPSSY WEB D3V custom geometric brand identity and typography system"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#090D16] via-[#101726] to-[#0B1528] p-6">
            <div className="text-center">
              <Layers className="mx-auto h-7 w-7 text-[#00D2FF] mb-2" />
              <p className="font-display text-lg font-bold text-[#F4F7FB]">
                OPSSY WEB D3V
              </p>
              <p className="font-mono-tech text-xs text-[#94A3B8]">
                Visual Identity &amp; UI Systems
              </p>
            </div>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/25 to-transparent"
        />
      </div>

      {/* Bottom UI specification bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-5 py-3.5 border-t border-white/[0.08] bg-[#0B111E]">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#F4F7FB] truncate">
            Identities · Credentials · Auth Flows
          </p>
          <p className="font-mono-tech text-[11px] text-[#94A3B8] truncate">
            #00D2FF / #1A6DFF · Vector &amp; Mobile UI
          </p>
        </div>
        <span className="font-mono-tech text-[11px] text-[#00D2FF] shrink-0">
          Design System
        </span>
      </div>
    </div>
  );
}
