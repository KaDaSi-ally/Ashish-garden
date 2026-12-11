import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VENUE_CONFIG } from '../config/venue';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
  onCheckDate: () => void;
}

const NAV_LINKS = [
  { href: '#spaces', label: 'Spaces & Stays' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#policies', label: 'Policies' },
] as const;

export function Navbar({ onNavigate, onCheckDate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  const handleCheckDateClick = () => {
    setMobileMenuOpen(false);
    onCheckDate();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DCCE] bg-[#F7F4EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="shrink-0 whitespace-nowrap font-serif text-lg font-semibold tracking-[0.12em] text-[#19382B] transition-colors hover:text-[#122920] sm:text-xl"
        >
          {VENUE_CONFIG.wordmark}
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#2F3A34] underline-offset-8 transition-colors hover:text-[#19382B] hover:underline hover:decoration-[#B88A44]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ compact mobile menu button) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleCheckDateClick}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#19382B] px-4 py-2 text-sm font-medium text-[#F7F4EC] transition-colors duration-150 hover:bg-[#122920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A44]"
          >
            Check Date
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DCD4C4] text-[#19382B] transition-colors hover:bg-[#EFECE2] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E3DCCE] bg-[#FFFFFF] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#EFECE2]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium text-[#19382B]"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-[#B88A44]">
                  →
                </span>
              </a>
            ))}
            <a
              href={VENUE_CONFIG.telHref}
              className="tabular-nums flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium text-[#58625B]"
            >
              <span>Call Venue Desk</span>
              <span className="text-[#19382B]">{VENUE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
