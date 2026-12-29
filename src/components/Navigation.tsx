import {useEffect, useRef, useState} from 'react';
import {Link, NavLink} from 'react-router-dom';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {NAV_LINKS, STUDIO_CONTACT} from '../data/studio';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleClose = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b-2 border-[#FF5A1F] bg-[#111214]'
            : 'border-b border-[#F4F1EA]/12 bg-[#111214]/95'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10 lg:px-14">
          {/* Zone 1: Single wordmark with subtle racing bars */}
          <Link
            to="/"
            className="font-display inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-2xl font-black italic tracking-[-0.01em] text-[#F4F1EA] uppercase transition-colors hover:text-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
          >
            <span aria-hidden="true" className="inline-flex h-5 items-stretch gap-[3px]">
              <span className="w-[3px] -skew-x-[18deg] bg-[#FF5A1F]" />
              <span className="w-[2px] -skew-x-[18deg] bg-[#F4F1EA]" />
            </span>
            <span>Auto Alchemy</span>
          </Link>

          {/* Zone 2: Clean single-line route links with active state indicator */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({isActive}) =>
                  `relative shrink-0 whitespace-nowrap py-1 text-xs font-bold tracking-[0.12em] uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F] ${
                    isActive
                      ? 'text-[#FF5A1F] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[2px] after:bg-[#FF5A1F]'
                      : 'text-[#F4F1EA]/85 hover:text-[#FF5A1F]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/contact"
              className="hidden min-h-[40px] shrink-0 items-center whitespace-nowrap bg-[#FF5A1F] px-5 py-2 text-xs font-extrabold tracking-[0.1em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F] sm:inline-flex"
            >
              Book a Service
            </Link>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="garage-menu"
              aria-label="Open menu"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F] lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Solid (no-glass) full-screen mobile overlay */}
      {menuOpen && (
        <div
          id="garage-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="animate-quick-fade fixed inset-0 z-50 flex flex-col justify-between bg-[#111214] text-[#F4F1EA]"
        >
          {/* Twin vertical racing stripe accent on right edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 right-4 flex gap-1.5 opacity-80"
          >
            <span className="h-full w-[3px] bg-[#FF5A1F]" />
            <span className="h-full w-[2px] bg-[#F4F1EA]" />
          </div>

          <div className="flex h-16 items-center justify-between border-b-2 border-[#FF5A1F] px-5">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="font-display text-2xl font-black italic tracking-[-0.01em] text-[#F4F1EA] uppercase"
            >
              Auto Alchemy
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={handleClose}
              aria-label="Close menu"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
            >
              <X className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8 pr-12">
            <ul className="divide-y divide-[#F4F1EA]/15 border-y border-[#F4F1EA]/15">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={() => setMenuOpen(false)}
                    className={({isActive}) =>
                      `flex items-center justify-between gap-4 py-4 transition-colors ${
                        isActive ? 'text-[#FF5A1F]' : 'text-[#F4F1EA] hover:text-[#FF5A1F]'
                      }`
                    }
                  >
                    {({isActive}) => (
                      <>
                        <span className="flex items-baseline gap-4">
                          <span className="font-display text-xl font-bold italic text-[#FF5A1F] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-4xl font-extrabold italic uppercase">
                            {link.label}
                          </span>
                          {isActive && (
                            <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
                              Active
                            </span>
                          )}
                        </span>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-[#FF5A1F]" strokeWidth={2} />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink
                  to="/privacy"
                  onClick={() => setMenuOpen(false)}
                  className={({isActive}) =>
                    `flex items-center justify-between gap-4 py-4 transition-colors ${
                      isActive ? 'text-[#FF5A1F]' : 'text-[#B0ABA2] hover:text-[#FF5A1F]'
                    }`
                  }
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-display text-xl font-bold italic text-[#FF5A1F] tabular-nums">
                      06
                    </span>
                    <span className="font-display text-3xl font-extrabold italic uppercase">
                      Privacy
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#FF5A1F]" strokeWidth={2} />
                </NavLink>
              </li>
            </ul>

            <div className="mt-8 space-y-4">
              <div className="space-y-1 text-sm text-[#B0ABA2]">
                <p className="font-bold text-[#F4F1EA]">{STUDIO_CONTACT.phoneDisplay}</p>
                <p>
                  {STUDIO_CONTACT.addressLine1}, {STUDIO_CONTACT.addressLine2}
                </p>
                <p className="text-xs">{STUDIO_CONTACT.hours}</p>
              </div>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#FF5A1F] px-6 py-3 text-sm font-extrabold tracking-[0.08em] text-[#111214] uppercase"
              >
                <span>Book a Service</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
