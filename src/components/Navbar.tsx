import { useState, useEffect } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';

interface NavbarProps {
  isMusicOn: boolean;
  onToggleMusic: () => void;
}

const NAV_LINKS = [
  { href: '#countdown', label: 'Countdown' },
  { href: '#gifts', label: 'Gifts' },
  { href: '#lanterns', label: 'Lanterns' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#wish-card', label: 'Wish Card' },
];

export function Navbar({ isMusicOn, onToggleMusic }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-30 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[#080b24]/88 backdrop-blur-md border-b border-white/10'
          : 'bg-[#080b24]/55 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-display text-lg font-semibold tracking-tight text-[#f7f3e9] whitespace-nowrap shrink-0 hover:text-[#ffe399] transition-colors"
        >
          Wishora
        </a>

        {/* Zone 2: Clean single-line smooth-scroll navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-[#c3c8e6] hover:text-[#f7f3e9] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#f5c451] after:transition-transform hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary control (Music toggle + mobile drawer trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicOn}
            aria-label={isMusicOn ? 'Turn off background music' : 'Turn on background music'}
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
              isMusicOn
                ? 'bg-[#f5c451] text-[#080b24] border-[#f5c451] hover:bg-[#ffe399]'
                : 'bg-white/8 text-[#f7f3e9] border-white/18 hover:bg-white/15'
            }`}
          >
            {isMusicOn ? <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> : <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{isMusicOn ? 'Music On' : 'Music Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#f7f3e9] hover:bg-white/15 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-white/10 bg-[#0a0e29]/96 backdrop-blur-lg px-4 py-4"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-[#e7e9f8] hover:bg-white/10 hover:text-[#ffe399] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
