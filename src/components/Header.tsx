import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  language: Language;
  onNavigate: (sectionId: string) => void;
}

export function Header({ language, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  const links = [
    { id: 'map', label: t.map },
    { id: 'destinations', label: t.destinations },
    { id: 'memberships', label: t.memberships },
    { id: 'stories', label: t.stories },
  ];

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F5C75E]/22 bg-[#1A0710]/94">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2.5 sm:gap-8 sm:px-6">
        {/* Zone 1: Exact brand logo blended directly onto header background */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLink('top');
          }}
          aria-label="Divine Destinies India — Home"
          className="inline-flex shrink-0 items-center bg-transparent py-0.5 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD97A]"
        >
          <img
            src="/assets/aistudio/image_logo_dfa1084a.png"
            alt="Divine Destinies India — Your Journey Our Priority"
            className="h-10 w-auto object-contain sm:h-12 [filter:drop-shadow(0_0_0.6px_rgba(255,244,222,0.98))_drop-shadow(0_0_1.3px_rgba(255,232,178,0.9))_drop-shadow(0_0_8px_rgba(245,199,94,0.28))]"
            decoding="async"
          />
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Primary navigation"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLink(link.id);
              }}
              className="whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 text-sm font-medium text-[#F0D6C4] transition-colors hover:border-[#F5C75E] hover:text-[#FFF8EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD97A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action button + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('booking')}
            className="hidden whitespace-nowrap shrink-0 rounded-md bg-gradient-to-r from-[#D94F14] to-[#EE791E] px-5 py-2.5 text-sm font-semibold text-[#FFF9F0] shadow-[0_8px_22px_-8px_rgba(238,121,30,0.6)] transition-transform hover:-translate-y-0.5 hover:from-[#C2420D] hover:to-[#DC6814] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD97A] sm:inline-flex"
          >
            {t.bookCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#F5C75E]/35 text-[#FFD97A] transition-colors hover:bg-[#35101F] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#F5C75E]/22 bg-[#210913] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.id);
                }}
                className="rounded-md px-2 py-2 text-base font-medium text-[#F5DEC9] transition-colors hover:bg-[#371120] hover:text-[#FFD97A]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLink('booking')}
              className="mt-2 w-full rounded-md bg-gradient-to-r from-[#D94F14] to-[#EE791E] px-5 py-3 text-sm font-semibold text-[#FFF9F0] transition-colors hover:from-[#C2420D] hover:to-[#DC6814]"
            >
              {t.bookCta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
