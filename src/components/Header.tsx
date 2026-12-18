import { useState } from 'react';
import { NAV_LINKS } from '../data/siteData';
import BrandLogo from './BrandLogo';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#040E22]/95 border-b border-[#132E5C]">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-3 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="flex items-center shrink-0 bg-white px-3 py-1 rounded-lg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645]"
          aria-label="J.O.U Technologies International Ltd. Home"
        >
          <BrandLogo size="header" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-body text-label-lg text-white/90 hover:text-[#5CE645] transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-gradient-to-r from-[#2D8D25] to-[#5CE645] text-white font-body font-semibold text-label-lg shadow-[0_4px_14px_rgba(92,230,69,0.3)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645] transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span>Get in Touch</span>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </a>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-[#082B64] border border-white/25 text-white hover:bg-[#0B4A8B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645] transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-[#132E5C] bg-[#040E22] px-gutter-md py-gutter-md"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-gutter-md"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="font-body text-label-lg text-white/90 hover:text-[#5CE645] py-1"
              >
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-gradient-to-r from-[#2D8D25] to-[#5CE645] text-white font-body font-semibold text-label-lg"
            >
              <span>Get in Touch</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
