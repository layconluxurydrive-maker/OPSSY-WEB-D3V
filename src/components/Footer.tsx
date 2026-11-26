import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO_EMAIL, STUDIO_PHONE, STUDIO_PHONE_RAW } from '../data/portfolioData';

const FOOTER_NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'X / Twitter', href: 'https://x.com/' },
  { label: 'LinkedIn', href: 'https://linkedin.com/' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#070B13]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <a href="#top" aria-label="Back to top">
              <BrandMark showWordmark compact />
            </a>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[#94A3B8]">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="hover:text-[#00D2FF] transition-colors"
              >
                {STUDIO_EMAIL}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:+${STUDIO_PHONE_RAW}`}
                className="hover:text-[#00D2FF] transition-colors"
              >
                {STUDIO_PHONE}
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6"
          >
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#94A3B8] hover:text-[#F4F7FB] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social / GitHub Slots */}
          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#94A3B8] hover:text-[#00D2FF] transition-colors whitespace-nowrap"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p>© {currentYear} OPSSY WEB D3V — Digital Innovation. All rights reserved.</p>
          <p className="font-mono-tech">
            Full-Stack Web Engineering &amp; Brand Systems
          </p>
        </div>
      </div>
    </footer>
  );
}
